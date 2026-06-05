import { useEffect, useMemo, useState } from "react";
import {
  Box,
  Button,
  Card,
  CardActions,
  Divider,
  FormControl,
  FormLabel,
  IconButton,
  Input,
  Modal,
  ModalDialog,
  Sheet,
  Stack,
  Table,
  Typography,
} from "@mui/joy";
import { AddRounded, DeleteRounded, EditRounded } from "@mui/icons-material";
import { useBusiness } from "hooks/useBusiness";
import LoadingInformation from "./LoadingInformation";
import ConfirmationDialog from "./ConfirmationDialog";
import { deleteOne, insertAndReturn, query, updateOne } from "pages/api/supabase";
import type { ICategory, ISubcategory } from "types/interfaces";

const slugify = (s: string) =>
  s
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");

type Mode = "category" | "subcategory";

export default function MyCategories() {
  const { business } = useBusiness();
  const [isLoading, setIsLoading] = useState(true);

  const [categories, setCategories] = useState<ICategory[]>([]);
  const [subcategories, setSubcategories] = useState<ISubcategory[]>([]);

  const [openModal, setOpenModal] = useState(false);
  const [mode, setMode] = useState<Mode>("category");

  const [editingCategory, setEditingCategory] = useState<ICategory | null>(null);
  const [editingSubcategory, setEditingSubcategory] = useState<ISubcategory | null>(null);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [parentCategoryId, setParentCategoryId] = useState<number | null>(null);

  const [openConfirm, setOpenConfirm] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<
    { mode: Mode; id: number } | null
  >(null);

  const parentCategory = useMemo(
    () => categories.find((c) => c.id === parentCategoryId) || null,
    [categories, parentCategoryId]
  );

  const load = async () => {
    if (!business?.id) return;
    setIsLoading(true);
    const cats = (await query("category", "business_id", business.id)) || [];
    const subs = (await query("subcategory", "business_id", business.id)) || [];
    setCategories(cats);
    setSubcategories(subs);
    setIsLoading(false);
  };

  useEffect(() => {
    if (business?.id) load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [business?.id]);

  if (!business) return <LoadingInformation />;
  if (isLoading) {
    return (
      <LoadingInformation
        title="Cargando..."
        description="Obteniendo tus categorías y subcategorías."
      />
    );
  }

  const openNewCategory = () => {
    setMode("category");
    setEditingCategory(null);
    setName("");
    setDescription("");
    setOpenModal(true);
  };

  const openEditCategory = (cat: ICategory) => {
    setMode("category");
    setEditingCategory(cat);
    setName(cat.name || "");
    setDescription(cat.description || "");
    setOpenModal(true);
  };

  const openNewSubcategory = (categoryId?: number) => {
    setMode("subcategory");
    setEditingSubcategory(null);
    setName("");
    setDescription("");
    setParentCategoryId(categoryId || categories[0]?.id || null);
    setOpenModal(true);
  };

  const openEditSubcategory = (sub: ISubcategory) => {
    setMode("subcategory");
    setEditingSubcategory(sub);
    setName(sub.name || "");
    setDescription(sub.description || "");
    setParentCategoryId(sub.category_id);
    setOpenModal(true);
  };

  const askDelete = (m: Mode, id: number) => {
    setDeleteTarget({ mode: m, id });
    setOpenConfirm(true);
  };

  const doDelete = async () => {
    if (!deleteTarget) return;
    if (deleteTarget.mode === "category") {
      await deleteOne("category", deleteTarget.id);
      setCategories(categories.filter((c) => c.id !== deleteTarget.id));
      setSubcategories(subcategories.filter((s) => s.category_id !== deleteTarget.id));
    } else {
      await deleteOne("subcategory", deleteTarget.id);
      setSubcategories(subcategories.filter((s) => s.id !== deleteTarget.id));
    }
    setOpenConfirm(false);
  };

  const save = async () => {
    const slug = slugify(name);
    if (!name.trim() || !slug) return;

    if (mode === "category") {
      if (editingCategory) {
        const updated = await updateOne("category", editingCategory.id, {
          ...editingCategory,
          name,
          slug,
          description,
        });
        if (updated) {
          setCategories(categories.map((c) => (c.id === updated.id ? updated : c)));
        }
      } else {
        const created = await insertAndReturn("category", {
          business_id: business.id,
          name,
          slug,
          description,
        });
        if (created) setCategories([...categories, created]);
      }
    } else {
      const category_id = parentCategoryId || categories[0]?.id;
      if (!category_id) return;

      if (editingSubcategory) {
        const updated = await updateOne("subcategory", editingSubcategory.id, {
          ...editingSubcategory,
          category_id,
          name,
          slug,
          description,
        });
        if (updated) {
          setSubcategories(
            subcategories.map((s) => (s.id === updated.id ? updated : s))
          );
        }
      } else {
        const created = await insertAndReturn("subcategory", {
          business_id: business.id,
          category_id,
          name,
          slug,
          description,
        });
        if (created) setSubcategories([...subcategories, created]);
      }
    }

    setOpenModal(false);
  };

  return (
    <Stack spacing={2}>
      <Card>
        <Box
          sx={{
            mb: 1,
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            justifyContent: "space-between",
            alignItems: { xs: "flex-start", sm: "center" },
            gap: 1,
          }}
        >
          <Stack>
            <Typography level="title-md">Categorías</Typography>
            <Typography level="body-sm">
              Organiza tu catálogo por categorías y subcategorías.
            </Typography>
          </Stack>
          <Stack direction="row" spacing={1}>
            <Button
              color="success"
              size="sm"
              variant="solid"
              startDecorator={<AddRounded />}
              onClick={openNewCategory}
            >
              Nueva categoría
            </Button>
            <Button
              color="primary"
              size="sm"
              variant="soft"
              startDecorator={<AddRounded />}
              onClick={() => openNewSubcategory()}
              disabled={categories.length === 0}
            >
              Nueva subcategoría
            </Button>
          </Stack>
        </Box>
        <Divider />

        <Sheet
          sx={{
            overflow: "auto",
            width: "100%",
            maxWidth: "100%",
            borderRadius: "md",
            maxHeight: "70vh",
            mt: 1,
          }}
        >
          <Table stickyHeader variant="outlined" stripe="even" sx={{ minWidth: 900 }}>
            <thead>
              <tr>
                <th>Tipo</th>
                <th>Nombre</th>
                <th>Slug</th>
                <th>Padre</th>
                <th>Descripción</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((c) => (
                <tr key={`cat-${c.id}`}>
                  <td>Categoría</td>
                  <td>{c.name}</td>
                  <td>{c.slug}</td>
                  <td>-</td>
                  <td>{c.description || ""}</td>
                  <td>
                    <IconButton
                      sx={{ mr: 1 }}
                      color="success"
                      variant="soft"
                      onClick={() => openEditCategory(c)}
                    >
                      <EditRounded />
                    </IconButton>
                    <IconButton
                      sx={{ mr: 1 }}
                      color="primary"
                      variant="soft"
                      onClick={() => openNewSubcategory(c.id)}
                    >
                      <AddRounded />
                    </IconButton>
                    <IconButton
                      color="danger"
                      variant="soft"
                      onClick={() => askDelete("category", c.id)}
                    >
                      <DeleteRounded />
                    </IconButton>
                  </td>
                </tr>
              ))}
              {subcategories.map((s) => (
                <tr key={`sub-${s.id}`}>
                  <td>Subcategoría</td>
                  <td>{s.name}</td>
                  <td>{s.slug}</td>
                  <td>{categories.find((c) => c.id === s.category_id)?.name || "-"}</td>
                  <td>{s.description || ""}</td>
                  <td>
                    <IconButton
                      sx={{ mr: 1 }}
                      color="success"
                      variant="soft"
                      onClick={() => openEditSubcategory(s)}
                    >
                      <EditRounded />
                    </IconButton>
                    <IconButton
                      color="danger"
                      variant="soft"
                      onClick={() => askDelete("subcategory", s.id)}
                    >
                      <DeleteRounded />
                    </IconButton>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Sheet>
      </Card>

      <Modal open={openModal} onClose={() => setOpenModal(false)} sx={{ zIndex: 999999 }}>
        <ModalDialog sx={{ width: { xs: "90%", sm: 640 }, maxWidth: "100%" }}>
          <Typography level="title-md" sx={{ mb: 1 }}>
            {mode === "category"
              ? editingCategory
                ? "Editar categoría"
                : "Nueva categoría"
              : editingSubcategory
                ? "Editar subcategoría"
                : "Nueva subcategoría"}
          </Typography>
          <Divider />
          <Stack spacing={2} sx={{ mt: 2 }}>
            {mode === "subcategory" && (
              <Box>
                <Typography level="body-sm" sx={{ mb: 0.5 }}>
                  Categoría padre
                </Typography>
                <Sheet variant="outlined" sx={{ p: 1, borderRadius: "md" }}>
                  <select
                    style={{ width: "100%", padding: 8, border: "none", background: "transparent" }}
                    value={parentCategoryId || ""}
                    onChange={(e) => setParentCategoryId(Number(e.target.value))}
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </Sheet>
                <Typography level="body-xs" sx={{ mt: 0.5, color: "text.tertiary" }}>
                  Actual: {parentCategory?.name || "-"}
                </Typography>
              </Box>
            )}

            <FormControl>
              <FormLabel>Nombre</FormLabel>
              <Input value={name} onChange={(e) => setName(e.target.value)} />
            </FormControl>

            <FormControl>
              <FormLabel>Descripción (opcional)</FormLabel>
              <Input value={description} onChange={(e) => setDescription(e.target.value)} />
            </FormControl>
          </Stack>
          <CardActions sx={{ justifyContent: "flex-end", mt: 2 }}>
            <Button variant="outlined" color="danger" onClick={() => setOpenModal(false)}>
              Cancelar
            </Button>
            <Button onClick={save} disabled={!name.trim()}>
              Guardar
            </Button>
          </CardActions>
        </ModalDialog>
      </Modal>

      <ConfirmationDialog
        open={openConfirm}
        onCancel={() => setOpenConfirm(false)}
        onConfirm={doDelete}
        title="¿Seguro que deseas eliminar?"
        description={
          deleteTarget?.mode === "category"
            ? "Se eliminarán también sus subcategorías. Esta acción no se puede deshacer."
            : "Esta acción no se puede deshacer."
        }
      />
    </Stack>
  );
}

