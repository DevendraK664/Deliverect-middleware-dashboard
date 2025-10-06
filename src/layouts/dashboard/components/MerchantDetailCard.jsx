import { Card, CardContent, Grid, Stack, Typography, IconButton, Tooltip } from "@mui/material";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import { parseISO, format as formatDate } from "date-fns";
import { useState } from "react";
import PropTypes from "prop-types";

const safeDate = (date) => {
  if (!date) return "-";
  try {
    return formatDate(parseISO(date), "yyyy-MM-dd HH:mm");
  } catch {
    return String(date);
  }
};

export default function MerchantDetailCard({ merchant, total }) {
  const [showClientId, setShowClientId] = useState(false);
  const mask = (v) => (!v ? "" : showClientId ? v : `${v.slice(0, 4)}••••${v.slice(-4)}`);
  const copy = async (t) => {
    try {
      await navigator.clipboard.writeText(t || "");
    } catch {}
  };

  if (!merchant) return null;

  return (
    <Card>
      <CardContent>
        <Stack direction="row" justifyContent="space-between" alignItems="center" mb={1}>
          <Stack>
            <Typography variant="h6">Merchant Details</Typography>
            {Number.isFinite(total) && (
              <Typography variant="caption" color="text.secondary" sx={{ "&::after": { content: '":"', fontWeight: 800, ml: 0.25 }, }}>
                Total merchants {total}
              </Typography>
            )}
          </Stack>
          <Stack direction="row" spacing={1} alignItems="center">
            <Tooltip title={showClientId ? "Hide Client ID" : "Show Client ID"}>
              <IconButton size="small" onClick={() => setShowClientId((s) => !s)}>
                {showClientId ? <VisibilityOffIcon /> : <VisibilityIcon />}
              </IconButton>
            </Tooltip>
            {merchant.clientId && (
              <Tooltip title="Copy Client ID">
                <IconButton size="small" onClick={() => copy(merchant.clientId)}>
                  <ContentCopyIcon fontSize="small" />
                </IconButton>
              </Tooltip>
            )}
          </Stack>
        </Stack>

        <Grid container spacing={2} >
          <Grid item xs={12} md={6} lg={4}>
            <Typography variant="caption" color="text.secondary" sx={{ "&::after": { content: '":"', fontWeight: 800, ml: 0.25 }, }} >
              Decrypted Client ID
            </Typography>
            <Typography variant="body1" sx={{ wordBreak: "break-all", }}>
              {mask(merchant.clientId)}
            </Typography>
          </Grid>
          <Grid item xs={12} md={6} lg={4}>
            <Typography variant="caption" color="text.secondary" sx={{ "&::after": { content: '":"', fontWeight: 800, ml: 0.25 }, }}>
              Merchant Name 
            </Typography>
            <Typography variant="body1">{merchant.merchantName || "-"}</Typography>
          </Grid>
          <Grid item xs={12} md={6} lg={4}>
            <Typography variant="caption" color="text.secondary" sx={{ "&::after": { content: '":"', fontWeight: 800, ml: 0.25 }, }}>
              Internal Merchant ID 
            </Typography>
            <Typography variant="body1">{merchant.internalMerchantId || "-"}</Typography>
          </Grid>
          <Grid item xs={12} md={6} lg={4}>
            <Typography variant="caption" color="text.secondary" sx={{ "&::after": { content: '":"', fontWeight: 800, ml: 0.25 }, }}>
              Platform 
            </Typography>
            <Typography variant="h6">{merchant.platform || "-"}</Typography>
          </Grid>
          <Grid item xs={12} md={6} lg={4}>
            <Typography variant="caption" color="text.secondary" sx={{ "&::after": { content: '":"', fontWeight: 800, ml: 0.25 }, }}>
              Created At 
            </Typography>
            <Typography variant="body1">{safeDate(merchant.createdAt)}</Typography>
          </Grid>
        </Grid>

        <Typography variant="subtitle1" sx={{ mt: 3 }}>
          Webhooks
        </Typography>
        <Grid container spacing={2}>
          {[
            ["Orders Webhook", "ordersWebhookURL"],
            ["Sync Products URL", "syncProductsURL"],
            ["Sync Tables URL", "syncTablesURL"],
            ["Sync Floors URL", "syncFloorsURL"],
            ["Operations Webhook", "operationsWebhookURL"],
            ["Store Status Webhook", "storeStatusWebhookURL"],
          ].map(([label, key]) => (
            <Grid key={key} item xs={12} md={6} lg={4}>
              <Typography
                variant="caption"
                color="text"
                sx={{
                  "&::after": {
                    content: '":"', // or '" : "' if you want a space before it
                    fontWeight: 700,
                    ml: 0.25, // a little spacing before the colon
                  },
                }}
              >
                {label}
              </Typography>
              <Typography variant="body2" sx={{ wordBreak: "break-all" }}>
                {merchant[key] ?? "-"}
              </Typography>
            </Grid>
          ))}
        </Grid>
      </CardContent>
    </Card>
  );

  MerchantDetailCard.propTypes = {
    // the selected merchant
    merchant: PropTypes.shape({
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
    }).isRequired,

    // optional—just for the subtitle
    total: PropTypes.number,
  };

  MerchantDetailCard.defaultProps = {
    total: 0,
  };

}
