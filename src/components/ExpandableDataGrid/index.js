/* eslint-disable */
import React, { useState } from 'react';
import { DataGrid } from '@mui/x-data-grid';
import { IconButton, Box, Collapse } from '@mui/material';
import { Add, Remove } from '@mui/icons-material';
import PropTypes from 'prop-types';

const ExpandableDataGrid = ({ rows, columns, maxVisibleColumns = 5, ...options }) => {
    const [expandedRowIds, setExpandedRowIds] = useState({});

    const handleExpandClick = (id) => {
        setExpandedRowIds((prev) => ({
            ...prev,
            [id]: !prev[id],
        }));
    };

    const visibleColumns = columns.slice(0, maxVisibleColumns);
    const extraColumns = columns.slice(maxVisibleColumns);

    const extendedColumns = [
        ...visibleColumns,
        {
            field: 'expand',
            headerName: '',
            sortable: false,
            filterable: false,
            width: 50,
            renderCell: (params) => (
                <IconButton
                    size="small"
                    onClick={() => handleExpandClick(params.row.id)}
                >
                    {expandedRowIds[params.row.id] ? <Remove /> : <Add />}
                </IconButton>
            ),
        },
    ];

    const renderExpandedRow = (params) => {
        console.log(expandedRowIds[params.row.id], expandedRowIds);
        if (expandedRowIds[params.row.id]) {
            return (
                <Box
                    sx={{
                        padding: '8px',
                        borderBottom: '1px solid #ccc',
                        backgroundColor: '#f9f9f9',
                        display: 'flex',
                        flexDirection: 'column',
                        width: '100%',
                    }}
                >
                    {extraColumns.map((col) => (
                        <Box key={col.field} sx={{ marginBottom: '4px' }}>
                            <strong>{col.headerName}:</strong> {params.row[col.field]}
                        </Box>
                    ))}
                </Box>
            );
        }
        return null;
    };

    const CustomRow = (props) => {
        const { row } = props;
        console.log(expandedRowIds[row.id], expandedRowIds, row);
        return (
            <>
                <div {...props} />
                {expandedRowIds[row.id] && (
                    <div style={{ paddingLeft: '56px' }}>
                        {renderExpandedRow({ row })}
                    </div>
                )}
            </>
        );
    };

    return (
        <div style={{ position: 'relative' }}>
            <DataGrid
                rows={rows}
                columns={extendedColumns}
                autoHeight
                disableSelectionOnClick
                pageSize={5}
                rowsPerPageOptions={[5, 10, 20]}
                slots={{
                    row: CustomRow,
                }}
                {...options}
            />
        </div>
    );
};

ExpandableDataGrid.propTypes = {
    rows: PropTypes.array.isRequired,
    columns: PropTypes.array.isRequired,
    maxVisibleColumns: PropTypes.number,
};

export default ExpandableDataGrid;
