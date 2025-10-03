import React, {useEffect,useState} from "react";
import {IconButton, Menu, MenuItem} from "@mui/material";
import TabPageHeader from "../../header/tabpageheader";
import data from "../../../../../../layouts/dashboard/components/Projects/data";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import MDBox from "../../../../../../components/MDBox";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import RefreshIcon from "@mui/icons-material/Refresh";
import {getFields} from "../../../../../dialog/formfields";
import GenericForm from "../../../../../dialog/genericform";
import DataTableConfig from "../../../../../Tables/DataTableConfig";
import PropTypes from "prop-types";
import useConfigApi from "../../../../../utils/configapi";
import Endpoints from "../../../../../utils/endpoints";
import toast from "react-hot-toast";
import tableData from "../../../../../tabledata";

const HostConfig = ({ selectedRowData }) => {
  const { hostConfigColumns } = tableData();
  const { hostConfigFields, hostConfigYupValidation } = getFields(); // Destructure hostConfigFields
  const [hostConfig, setHostConfig] = useState([]);
  const [anchorEl, setAnchorEl] = useState(null);
  const [activeRowIndex, setActiveRowIndex] = useState(null);
  const [isModalOpen, setModalOpen] = useState(false);
  const [dialogData, setDialogData] = React.useState(null);
  const [dialogMode, setDialogMode] = React.useState("edit");
  const [dialogTitle, setDialogTitle] = React.useState("Create Host Config");
  const [banks, setBanks] = useState([]);
  const [hostConfigFieldsModified, setHostConfigFieldsModified] = useState([]);
  const [formWatch, setFormWatch] = useState();
  // Store last subscription cleanup
  const [formWatchSubscription, setFormWatchSubscription] = useState();
  const api = useConfigApi();
  const [loading , setLoading] = useState(false);

  const handleClick = () => {
    setDialogMode("create");
    setDialogData({});
    setModalOpen(true);
    setDialogTitle("Create Host Config");
  };

  const closeModal = () => {
    setModalOpen(false);
    setDialogData(null);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setActiveRowIndex(null);
  };

  const handleMenuOpen = (event, index) => {
    setAnchorEl(event.currentTarget);
    setActiveRowIndex(index);
  };

  const handleActionClick = (action, item) => {
    const row = hostConfig[activeRowIndex];
    if (action === "View") {
      setModalOpen(true);
      setDialogMode("view");
      setDialogData(row);
      setDialogTitle("View Host Config");
    } else if (action === "Edit") {
      setModalOpen(true);
      setDialogMode("edit");
      setDialogTitle("Edit Host Config");
      setDialogData(row);
    } else if (action === "Delete") {
      setModalOpen(true);
      setDialogMode("delete");
      setDialogTitle("Delete Host Config");
      setDialogData(row);
    }
    handleMenuClose();
  };

  const handleDialogSubmit = (formData) => {
    formData.controlConfigSerialNumber = selectedRowData.slNo;
    formData.schemes = formData.schemes
      .split(",")
      .map((s) => s.trim())
      .filter((s) => s.length > 0)
      .map(Number);

    console.log("Submitted data:", formData, dialogMode);
    // Call your API here
    if (dialogMode === "create") {
      // Handle create logic here
      api
        .post(Endpoints.hostConfig.createOrUpdate, formData)
        .then((response) => {
          toast.success("Host config successfully created.");
          fetchHostConfigs(); // Fetch the latest data after creation
        })
        .catch((error) => {
          const responseMessage = error?.response?.data?.responseMessage;
          if (responseMessage.includes("Scheme is already in use")) {
            toast.error(responseMessage);
          } else {
            toast.error("Internal error occurred while creating.");
          }
        });
    } else if (dialogMode === "edit") {
      api
        .put(Endpoints.hostConfig.createOrUpdate, formData)
        .then((response) => {
          toast.success("Host config successfully updated.");
          fetchHostConfigs(); // Fetch the latest data after editing
        })
        .catch((error) => {
          const responseMessage = error?.response?.data?.responseMessage;
          if (responseMessage.includes("Scheme is already in use")) {
            toast.error(responseMessage);
          } else {
            toast.error("Internal error occurred while updating.");
          }
        });
    }
  };

  const handleDialogDelete = (formData) => {
    if (!formData.slNo) {
      toast.error("Missing slNo for deletion.");
      return;
    }
    api
      .delete(Endpoints.hostConfig.deleteBySlNo(formData.slNo))
      .then(() => {
        toast.success("Host config successfully deleted.");
        fetchHostConfigs();
      })
      .catch(() => {
        toast.error("Error deleting header config.");
      });
  };

  useEffect(() => {
    fetchHostConfigs();
    fetchCardConfigs();
  }, []);

  // Handler for value changes
  const handleFormWatchChange = (values, info) => {
    // You can add your logic here
    if (info.name === "bankMasterSlNo" && info?.values) {
      const bank = info.values?.bankMasterSlNo;
      console.log(bank);
      const bankCheck = hostConfig.filter(
        (item) => item.bankMasterSlNo === bank && item.tieKeyLoadingEnable === true
      );
      if (bankCheck.length > 0 && bankCheck[0].slNo !== info.values?.slNo) {
        setHostConfigFieldsModified(
          hostConfigFieldsModified.map((field) =>
            field.name === "tieKeyLoadingEnable"
              ? { ...field, readonly: true, default: false }
              : field
          )
        );
      } else {
        setHostConfigFieldsModified(
          hostConfigFieldsModified.map((field) =>
            field.name === "tieKeyLoadingEnable" ? { ...field, readonly: false } : field
          )
        );
      }
    }
  };

  const fetchCardConfigs = async () => {
    const banksResponse = await api.get(Endpoints.banksMaster.getAll);
    const banks = banksResponse?.data?.data || [];
    // console.log(banks);
    const cardsResponse = await api.get(
      Endpoints.cardConfig.getByControlSlNo(selectedRowData.slNo)
    );
    const cards = cardsResponse?.data?.data || [];
    const cardOptions = cards.map((card) => ({
      label: card.configName + " | " + card.cardLabel,
      value: card.slNo,
    }));
    const bankOptions = banks.map((bank) => ({
      label: bank.bankName,
      value: bank.slNo,
    }));
    setBanks(bankOptions);
    setHostConfigFieldsModified(
      hostConfigFields.map((field) => {
        if (field.name === "schemes") {
          return { ...field, options: cardOptions };
        }
        if (field.name === "bankMasterSlNo") {
          return { ...field, options: bankOptions };
        }
        return field;
      })
    );
  };
  const fetchHostConfigs = () => {
    setLoading(true); // show loader at start 
    api.get(Endpoints.hostConfig.getByControlSlNo(selectedRowData.slNo))
      .then((response) => {
        const data = response?.data.data || [];
        if(!Array.isArray(data) || data.length == 0){
          toast.error("No valid host configs found.");
          setHostConfig([]);
          return;
        }
        console.log("data : ", data);
        const modifiedData = data.map((item, index) => {
          const action = (
            <>
              <IconButton onClick={(e) => handleMenuOpen(e, index)}>
                <MoreHorizIcon />
              </IconButton>
            </>
          );

          const cardConfigs = item.schemes
            ? item.schemes.map((s) => s.configName + " | " + s.cardLabel)
            : [];
          const schemes = item.schemes ? item.schemes.map((s) => s.slNo).join(", ") : "";
          const bankMasterSlNo = item.bank ? item.bank.slNo : "";
          return { ...item, action, schemes, bankMasterSlNo, cardConfigs };
        });
        console.log("Modified Data:", modifiedData);
        setHostConfig(modifiedData);
      })
      .catch((error) => {
        console.error("Error fetching host configs:", error);
        toast.error("Error while fetching records.");
      })
      .finally(() => {
      setLoading(false); //hide loader
    });
  };
  
  return (
    <>
      <MDBox
        sx={{
          px: 3,
          py: 2,
          bgcolor: "#fff",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <TabPageHeader
          title="Host Config"
          showButton={true}
          buttonLabel="Add"
          onButtonClick={handleClick}
        />
      </MDBox>
      <MDBox
        sx={{
          px: 3,
          py: 2,
          bgcolor: "#fff",
          borderBottom: "1px solid #d3e3fd",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          overflowX: "auto",
          width: "100%",
        }}
      >
        <DataTableConfig
          table={{ columns: hostConfigColumns, rows: hostConfig }}
          showTotalEntries={true}
          isSorted={true}
          noEndBorder
          entriesPerPage={true}
          canSearch={true}
        />
      </MDBox>
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
        onClick={handleMenuClose}
      >
        <MenuItem onClick={() => handleActionClick("View")}>
          <IconButton size="small">
            <i className="material-icons">visibility</i>
          </IconButton>
          View
        </MenuItem>
        <MenuItem onClick={() => handleActionClick("Edit")}>
          <IconButton size="small">
            <EditIcon fontSize="small" />
          </IconButton>
          Edit
        </MenuItem>
        <MenuItem onClick={() => handleActionClick("Delete")}>
          <IconButton size="small" color="error">
            <DeleteIcon fontSize="small" />
          </IconButton>
          Delete
        </MenuItem>
        {/*<MenuItem onClick={() => handleActionClick("Sync")}>*/}
        {/*    <IconButton size="small" color="error">*/}
        {/*        <RefreshIcon fontSize="small" />*/}
        {/*    </IconButton>*/}
        {/*    Sync*/}
        {/*</MenuItem>*/}
      </Menu>
      <GenericForm
        open={isModalOpen}
        handleClose={closeModal}
        title={dialogTitle}
        fields={hostConfigFieldsModified}
        onSubmit={handleDialogSubmit}
        onDelete={handleDialogDelete}
        initialData={dialogData}
        mode={dialogMode}
        useDialog={true}
        validationSchema={hostConfigYupValidation}
        onWatchChange={handleFormWatchChange}
      />
    </>
  );
};

HostConfig.propTypes = {
    selectedRowData: PropTypes.shape({
        controlName: PropTypes.string,
        controlType: PropTypes.string,
        slNo: PropTypes.number,
    }),
};
export default HostConfig;
