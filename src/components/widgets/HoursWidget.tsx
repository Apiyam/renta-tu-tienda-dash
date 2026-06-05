import React from "react";
import { Card, CardContent, Typography, Box, Table } from "@mui/joy";
import { useAppContext } from "AppContext";
import type { IBusinessHours, IHour } from "types/types";

function resolveHourRows(hours: IBusinessHours[] | IHour[] | undefined): IHour[] {
  if (!hours?.length) return [];
  const first = hours[0];
  if ('hours' in first && Array.isArray(first.hours)) {
    return first.hours;
  }
  return hours as IHour[];
}

const HoursWidget = () => {
  const { companyData } = useAppContext();
  const hourRows = resolveHourRows(companyData.hours);
  return (
    <Card variant="outlined" sx={{ mb: 2, width: '100%' }}>
      <CardContent>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
          <Table>
            <tbody>
              {hourRows.map((item, index) => (
                <tr key={index}>
                  <td width="25%">
                    <Typography>{item.day}</Typography>
                  </td>
                  <td>
                    <Typography>{item.isOpen ? item.start + " - " + item.end : "Cerrado"}</Typography>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Box>
      </CardContent>
    </Card>
  );
};

export default HoursWidget;