import * as React from "react";
import type { GetServerSideProps } from "next";
import Head from "next/head";
import Box from "@mui/joy/Box";
import Button from "@mui/joy/Button";
import Card from "@mui/joy/Card";
import Chip from "@mui/joy/Chip";
import Divider from "@mui/joy/Divider";
import Grid from "@mui/joy/Grid";
import Sheet from "@mui/joy/Sheet";
import Stack from "@mui/joy/Stack";
import Typography from "@mui/joy/Typography";
import AspectRatio from "@mui/joy/AspectRatio";

import { supabase } from "pages/api/supabase";
import type { ICategory, ICompany, IService, ISubcategory } from "types/interfaces";
import { convertToFormatMoney } from "utils/Utils";
import { stripHtmlToText } from "utils/descriptionHtml";

type Props = {
  business: ICompany | null;
  categories: ICategory[];
  subcategories: ISubcategory[];
  products: IService[];
};

export const getServerSideProps: GetServerSideProps<Props> = async (ctx) => {
  const company = String(ctx.params?.company || "");

  const { data: business } = await supabase
    .from("business")
    .select("*")
    .eq("clerk_id", company)
    .single();

  if (!business) {
    return {
      props: {
        business: null,
        categories: [],
        subcategories: [],
        products: [],
      },
    };
  }

  const { data: categories } = await supabase
    .from("category")
    .select("*")
    .eq("business_id", business.id)
    .order("sort_order", { ascending: true });

  const { data: subcategories } = await supabase
    .from("subcategory")
    .select("*")
    .eq("business_id", business.id)
    .order("sort_order", { ascending: true });

  const { data: products } = await supabase
    .from("service")
    .select("*")
    .eq("business_id", business.id)
    .eq("is_active", true)
    .order("id", { ascending: false });

  return {
    props: {
      business: business as any,
      categories: (categories || []) as any,
      subcategories: (subcategories || []) as any,
      products: (products || []) as any,
    },
  };
};

export default function TienditaPage({
  business,
  categories,
  subcategories,
  products,
}: Props) {
  const [activeCategory, setActiveCategory] = React.useState<number | null>(null);
  const [activeSubcategory, setActiveSubcategory] = React.useState<number | null>(null);

  const filtered = React.useMemo(() => {
    return products.filter((p) => {
      if (activeSubcategory != null) return p.subcategory_id === activeSubcategory;
      if (activeCategory != null) return p.category_id === activeCategory;
      return true;
    });
  }, [products, activeCategory, activeSubcategory]);

  if (!business) {
    return (
      <Sheet sx={{ minHeight: "100dvh", p: 4 }}>
        <Typography level="h2">Negocio no encontrado</Typography>
        <Typography level="body-md" sx={{ mt: 1 }}>
          Revisa la URL o vuelve más tarde.
        </Typography>
      </Sheet>
    );
  }

  const primary = (business as any)?.config?.primaryColor || "#0B6BCB";

  return (
    <>
      <Head>
        <title>{business.name || "Tiendita"}</title>
        <meta name="theme-color" content={primary} />
      </Head>

      <Sheet
        sx={{
          minHeight: "100dvh",
          background: `linear-gradient(180deg, ${primary}22 0%, transparent 45%)`,
        }}
      >
        <Box sx={{ maxWidth: 1100, mx: "auto", px: { xs: 2, md: 3 }, py: 3 }}>
          <Stack spacing={2}>
            <Card variant="outlined" sx={{ overflow: "hidden" }}>
              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={2}
                sx={{ alignItems: { xs: "flex-start", sm: "center" } }}
              >
                <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
                  <AspectRatio ratio="1" sx={{ width: 56, borderRadius: "50%" }}>
                    <img src={business.logo} alt={business.name} />
                  </AspectRatio>
                  <Box>
                    <Typography level="title-lg">{business.name}</Typography>
                    <Typography level="body-sm" sx={{ color: "text.tertiary" }}>
                      {business.slogan}
                    </Typography>
                  </Box>
                </Stack>
                <Box sx={{ flex: 1 }} />
                {business.whatsapp ? (
                  <Button
                    component="a"
                    href={`https://wa.me/${String(business.whatsapp).replace(/\D/g, "")}`}
                    target="_blank"
                    rel="noreferrer"
                    variant="solid"
                    sx={{ bgcolor: primary, "&:hover": { bgcolor: primary } }}
                  >
                    Pedir por WhatsApp
                  </Button>
                ) : null}
              </Stack>

              <Divider sx={{ my: 2 }} />

              <Typography level="body-md">{business.description}</Typography>
            </Card>

            <Card variant="outlined">
              <Typography level="title-md">Explorar</Typography>
              <Typography level="body-sm" sx={{ color: "text.tertiary", mb: 1 }}>
                Filtra por categorías y subcategorías.
              </Typography>

              <Stack direction="row" spacing={1} sx={{ flexWrap: "wrap" }}>
                <Chip
                  variant={activeCategory == null && activeSubcategory == null ? "solid" : "soft"}
                  color="primary"
                  onClick={() => {
                    setActiveCategory(null);
                    setActiveSubcategory(null);
                  }}
                  sx={{ cursor: "pointer" }}
                >
                  Todo
                </Chip>
                {categories.map((c) => (
                  <Chip
                    key={c.id}
                    variant={activeCategory === c.id && activeSubcategory == null ? "solid" : "soft"}
                    onClick={() => {
                      setActiveCategory(c.id);
                      setActiveSubcategory(null);
                    }}
                    sx={{ cursor: "pointer" }}
                  >
                    {c.name}
                  </Chip>
                ))}
              </Stack>

              {activeCategory != null ? (
                <Stack direction="row" spacing={1} sx={{ flexWrap: "wrap", mt: 1 }}>
                  {subcategories
                    .filter((s) => s.category_id === activeCategory)
                    .map((s) => (
                      <Chip
                        key={s.id}
                        variant={activeSubcategory === s.id ? "solid" : "soft"}
                        color="neutral"
                        onClick={() => setActiveSubcategory(s.id)}
                        sx={{ cursor: "pointer" }}
                      >
                        {s.name}
                      </Chip>
                    ))}
                </Stack>
              ) : null}
            </Card>

            <Grid container spacing={2}>
              {filtered.map((p) => (
                <Grid key={p.id} xs={12} sm={6} md={4}>
                  <Card variant="outlined" sx={{ height: "100%" }}>
                    {p.image ? (
                      <AspectRatio ratio="4/3" sx={{ borderRadius: "md", overflow: "hidden" }}>
                        <img src={p.image} alt={p.title} />
                      </AspectRatio>
                    ) : null}
                    <Stack spacing={0.5} sx={{ mt: 1 }}>
                      <Typography level="title-md">{p.title}</Typography>
                      <Typography level="body-sm" sx={{ color: "text.tertiary" }}>
                        {stripHtmlToText(p.description)}
                      </Typography>
                      <Box sx={{ mt: 0.5 }}>
                        {p.hidePrice ? (
                          <Typography level="body-sm" sx={{ fontWeight: 700 }}>
                            Precio a consultar
                          </Typography>
                        ) : (
                          <Typography level="body-sm" sx={{ fontWeight: 700 }}>
                            {convertToFormatMoney(p.price)}
                          </Typography>
                        )}
                      </Box>
                    </Stack>
                  </Card>
                </Grid>
              ))}
            </Grid>

            {filtered.length === 0 ? (
              <Card variant="outlined">
                <Typography level="body-md">
                  No hay productos para este filtro todavía.
                </Typography>
              </Card>
            ) : null}
          </Stack>
        </Box>
      </Sheet>
    </>
  );
}

