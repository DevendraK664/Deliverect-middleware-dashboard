import { useEffect, useState } from "react";
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
import Footer from "examples/Footer";
import MDBox from "components/MDBox";
import { useNavigate } from "react-router-dom";
import { Typography, CircularProgress } from "@mui/material";
import MerchantTable from "./components/MerchantTable";
import { merchantColumns } from "./components/columns";
import useApi from "../../components/Utils/api";

export default function MerchantsList() {
  const api = useApi();
  const [rows, setRows] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        setError("");
        const result = await api.get("merchant/allMerchant"); // { total, merchants }
        const list = Array.isArray(result?.data?.merchants) ? result.data.merchants : [];
        setRows(list);
        setTotal(Number.isInteger(result?.data?.total) ? result.data.total : list.length);
      } catch (e) {
        setError(e?.message || "Network Error");
      } finally {
        setLoading(false);
      }
    })();
  }, [api]);

  const handleView = (merchant) => {
    // Pass param + state; detail page uses state if present
    navigate(`/dashboard/${encodeURIComponent(merchant.internalMerchantId)}`, {
      state: { merchant, total },
    });
  };

  return (
    <DashboardLayout>
      <DashboardNavbar />
      <MDBox py={3}>
        {loading ? (
          <CircularProgress />
        ) : error ? (
          <Typography color="error">{error}</Typography>
        ) : (
          <MerchantTable rows={rows} columns={merchantColumns} onView={handleView} />
        )}
      </MDBox>
      <Footer />
    </DashboardLayout>
  );
}
