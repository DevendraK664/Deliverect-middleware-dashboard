import { useLocation, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
import Footer from "examples/Footer";
import MDBox from "components/MDBox";
import { Typography, CircularProgress } from "@mui/material";
import MerchantDetailCard from "./components/MerchantDetailCard";
import useApi from "../../components/Utils/api";

export default function MerchantDetail() {
  const { state } = useLocation(); // { merchant, total }
  const { id } = useParams(); // internalMerchantId (or whatever you decide)
  const api = useApi();

  const [merchant, setMerchant] = useState(state?.merchant || null);
  const [total, setTotal] = useState(state?.total ?? undefined);
  const [loading, setLoading] = useState(!state?.merchant);
  const [error, setError] = useState("");

  useEffect(() => {
    if (state?.merchant) return; // we already have it
    (async () => {
      try {
        setLoading(true);
        setError("");
        // fallback: fetch list and find by ID (if you don't have a /detail endpoint)
        const res = await api.get("merchant/allMerchant");
        const list = Array.isArray(res?.data?.merchants) ? res.data.merchants : [];
        const found = list.find((m) => m.internalMerchantId === id);
        setMerchant(found || null);
        setTotal(Number.isInteger(res?.data?.total) ? res.data.total : list.length);
      } catch (e) {
        setError(e?.message || "Network Error");
      } finally {
        setLoading(false);
      }
    })();
  }, [api, id, state]);

  return (
    <DashboardLayout>
      <DashboardNavbar />
      <MDBox py={3}>
        {loading ? (
          <CircularProgress />
        ) : error ? (
          <Typography color="error">{error}</Typography>
        ) : (
          <MerchantDetailCard merchant={merchant} total={total} />
        )}
      </MDBox>
      <Footer />
    </DashboardLayout>
  );
}
