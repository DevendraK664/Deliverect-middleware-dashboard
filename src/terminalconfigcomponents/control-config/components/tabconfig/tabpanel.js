import React from "react";
import PropTypes from "prop-types";
import { Box } from "@mui/material";

function TabPanel({ children, value, index, id, 'aria-labelledby': ariaLabelledby }) {
    return (
        <div
            role="tabpanel"
            hidden={value !== index}
            id={id || `tabpanel-${index}`}
            aria-labelledby={ariaLabelledby || `tab-${index}`}
        >
            {value === index && <Box sx={{ p: 2 }}>{children}</Box>}
        </div>
    );
}

TabPanel.propTypes = {
    children: PropTypes.node,
    value: PropTypes.number.isRequired,
    index: PropTypes.number.isRequired,
};

export default TabPanel;

