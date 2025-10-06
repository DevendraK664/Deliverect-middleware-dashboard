import { useMemo, useState } from "react";
import PropTypes from "prop-types";
import { Paper, TableContainer, Table, TableHead, TableRow, TableCell, TableBody,
  TablePagination, TextField, MenuItem, Select, FormControl, InputLabel, Grid, } from "@mui/material";

// Creative-Tim MD components for typography/button look & feel
import MDTypography from "components/MDTypography";
import MDButton from "components/MDButton";

export default function MerchantTable({
  rows,
  columns, // comes from your columns.js (see example below)
  onView,
  defaultRowsPerPage = 10,
}) {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRpp] = useState(defaultRowsPerPage);
  const [q, setQ] = useState("");

  const mask = (v) => (!v ? "" : `${v.slice(0, 4)}••••${v.slice(-4)}`);

  const filtered = useMemo(() => {
    if (!q) return rows;
    const s = q.toLowerCase();
    return rows.filter(
      (r) =>
        (r.merchantName || "").toLowerCase().includes(s) ||
        (r.internalMerchantId || "").toLowerCase().includes(s) ||
        (r.platform || "").toLowerCase().includes(s)
    );
  }, [rows, q]);

  const pageRows = useMemo(
    () => filtered.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage),
    [filtered, page, rowsPerPage]
  );
  const ACTION_W = "30%";

  return (
    <>
      {/* top controls: entries-per-page + search */}
      <Grid container spacing={2} alignItems="center" sx={{ mb: 1 }}>
        <Grid item>
          <FormControl size="small" variant="outlined" sx={{ minWidth: 110 }}>
            <InputLabel id="rpp">Entries</InputLabel>
            <Select
              labelId="rpp"
              value={rowsPerPage}
              label="Entries"
              onChange={(e) => {
                setRpp(e.target.value);
                setPage(0);
              }}
            >
              {[5, 10, 25, 50].map((n) => (
                <MenuItem key={n} value={n}>
                  {n}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs />
        <Grid item>
          <TextField
            size="small"
            placeholder="Search..."
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setPage(0);
            }}
          />
        </Grid>
      </Grid>

      <TableContainer
        component={Paper}
        variant="outlined"
        sx={{
          width: "100%",
          maxHeight: 560,
          overflow: "auto",
          borderRadius: 2,
        }}
      >
        <Table
          stickyHeader
          size="small"
          sx={{
            width: "100%",
            tableLayout: "fixed", // keeps header/body aligned by width
          }}
        >
          <colgroup>
            {columns.map((c) => (
              <col key={c.key} style={{ width: c.width }} />
            ))}
            <col style={{ width: ACTION_W }} />
          </colgroup>
          <TableHead>
            <TableRow
              color="white"
              sx={{
                "& th": {
                  bgcolor: "#2196F3",
                  color: "common.white",
                  borderBottom: (t) => `1px solid ${t.palette.divider}`,
                  py: 1.25,
                },
                paddingBottom: "1px",
                fontSize: "14px",
                textTransform: "capitalize",
                fontWeight: "light",
                cursor: "pointer",
              }}
            >
              {columns.map((c) => (
                <TableCell
                  key={c.key}
                  display="inline"
                  color="info"
                  sx={{
                    width: c.width, // numeric width from columns.js
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    px: 2,
                  }}
                >
                  <MDTypography
                    variant="button"
                    color="inherit"
                    fontWeight="bold"
                    sx={{ fontSize: 14, textTransform: "none" }}
                  >
                    {c.label}
                  </MDTypography>
                </TableCell>
              ))}

              {/* Action header */}
              <TableCell
                sx={{
                  width: 220,
                  textAlign: "right",
                  whiteSpace: "nowrap",
                }}
              >
                <MDTypography
                  variant="button"
                  color="inherit"
                  fontWeight="bold"
                  sx={{ fontSize: 14, textTransform: "none" }}
                >
                  Action
                </MDTypography>
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {pageRows.map((r, idx) => (
              <TableRow
                hover
                key={idx}
                sx={{
                  "& td": {
                    borderBottom: (t) => `1px solid ${t.palette.divider}`,
                    py: 1.25,
                    px: 4,
                  },
                }}
              >
                {columns.map((c) => {
                  let val = r[c.key];
                  if (c.key === "clientId" && val) val = mask(val);
                  return (
                    <TableCell
                      key={c.key}
                      sx={{
                        width: c.width,
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}
                      title={typeof val === "string" ? val : undefined}
                    >
                      <MDTypography
                        variant="button"
                        color="text"
                        sx={{ fontSize: 14, fontWeight: "regular", textTransform: "none" }}
                      >
                        {val ?? "-"}
                      </MDTypography>
                    </TableCell>
                  );
                })}

                <TableCell sx={{ width: 220, textAlign: "right" }}>
                  <MDButton
                    variant="text"
                    color="info"
                    onClick={() => onView(r)}
                    sx={{ fontWeight: "bold", fontSize: 14, textTransform: "none" }}
                  >
                    View Details
                  </MDButton>
                </TableCell>
              </TableRow>
            ))}

            {pageRows.length === 0 && (
              <TableRow>
                <TableCell colSpan={columns.length + 1}>
                  <MDTypography
                    variant="button"
                    color="text"
                    sx={{ fontSize: 14, textTransform: "none" }}
                  >
                    No results.
                  </MDTypography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        component="div"
        count={filtered.length}
        page={page}
        onPageChange={(_e, newPage) => setPage(newPage)}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={(e) => {
          setRpp(parseInt(e.target.value, 10));
          setPage(0);
        }}
        rowsPerPageOptions={[5, 10, 25, 50]}
        sx={{
          "& .MuiTablePagination-selectLabel, & .MuiTablePagination-displayedRows": {
            m: 0,
            fontSize: 13,
          },
        }}
      />
    </>
  );
}

const columnShape = PropTypes.shape({
  key: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  width: PropTypes.number, // px width for fixed layout
});

MerchantTable.propTypes = {
  rows: PropTypes.arrayOf(
    PropTypes.shape({
      clientId: PropTypes.string,
      merchantName: PropTypes.string,
      internalMerchantId: PropTypes.string,
      platform: PropTypes.string,
      createdAt: PropTypes.oneOfType([PropTypes.string, PropTypes.instanceOf(Date)]),
      ordersWebhookURL: PropTypes.string,
      syncProductsURL: PropTypes.string,
      syncTablesURL: PropTypes.string,
      syncFloorsURL: PropTypes.string,
      operationsWebhookURL: PropTypes.string,
      storeStatusWebhookURL: PropTypes.string,
    })
  ).isRequired,
  columns: PropTypes.arrayOf(columnShape).isRequired,
  onView: PropTypes.func.isRequired,
  defaultRowsPerPage: PropTypes.number,
};

MerchantTable.defaultProps = {
  defaultRowsPerPage: 10,
};
