import React from 'react'
import {FaChevronDown} from "react-icons/fa6";
import {
    Paper,
    styled,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow
} from "@mui/material";

const columns = [
    { id: 'propertyName', label: 'Property Name' },
    { id: 'revLeasingScore', label: 'Rev Leasing Score ®' },
    {
        id: 'location',
        label: 'Location',
        minWidth: 250,
    },
    { id: 'units', label: 'Units' },
    { id: 'rlsDeliveryDate', label: 'RLS Delivery Date' },
];

const rows = [
    {
        propertyName: 'ABC Property',
        revLeasingScore: 238,
        location: 'Lorem ipsum property address here',
        units: 500,
        rlsDeliveryDate: '4/11/25',
    },
    {
        propertyName: 'ABC Property',
        revLeasingScore: 678,
        location: 'Lorem ipsum property address here',
        units: 500,
        rlsDeliveryDate: '4/11/25',
    },
    {
        propertyName: 'ABC Property',
        revLeasingScore: 238,
        location: 'Lorem ipsum property address here',
        units: 500,
        rlsDeliveryDate: '4/11/25',
    },
    {
        propertyName: 'ABC Property',
        revLeasingScore: 678,
        location: 'Lorem ipsum property address here',
        units: 500,
        rlsDeliveryDate: '4/11/25',
    },
    {
        propertyName: 'ABC Property',
        revLeasingScore: 678,
        location: 'Lorem ipsum property address here',
        units: 500,
        rlsDeliveryDate: '4/11/25',
    },
    {
        propertyName: 'ABC Property',
        revLeasingScore: 238,
        location: 'Lorem ipsum property address here',
        units: 500,
        rlsDeliveryDate: '4/11/25',
    },
    {
        propertyName: 'ABC Property',
        revLeasingScore: 678,
        location: 'Lorem ipsum property address here',
        units: 500,
        rlsDeliveryDate: '4/11/25',
    },
    {
        propertyName: 'ABC Property',
        revLeasingScore: 678,
        location: 'Lorem ipsum property address here',
        units: 500,
        rlsDeliveryDate: '4/11/25',
    },
    {
        propertyName: 'ABC Property',
        revLeasingScore: 678,
        location: 'Lorem ipsum property address here',
        units: 500,
        rlsDeliveryDate: '4/11/25',
    },
    {
        propertyName: 'ABC Property',
        revLeasingScore: 238,
        location: 'Lorem ipsum property address here',
        units: 500,
        rlsDeliveryDate: '4/11/25',
    },
    {
        propertyName: 'ABC Property',
        revLeasingScore: 479,
        location: 'Lorem ipsum property address here',
        units: 500,
        rlsDeliveryDate: '4/11/25',
    },
    {
        propertyName: 'ABC Property',
        revLeasingScore: 479,
        location: 'Lorem ipsum property address here',
        units: 500,
        rlsDeliveryDate: '4/11/25',
    },
    {
        propertyName: 'ABC Property',
        revLeasingScore: 479,
        location: 'Lorem ipsum property address here',
        units: 500,
        rlsDeliveryDate: '4/11/25',
    },
    {
        propertyName: 'ABC Property',
        revLeasingScore: 479,
        location: 'Lorem ipsum property address here',
        units: 500,
        rlsDeliveryDate: '4/11/25',
    },
    {
        propertyName: 'ABC Property',
        revLeasingScore: 678,
        location: 'Lorem ipsum property address here',
        units: 500,
        rlsDeliveryDate: '4/11/25',
    },
    {
        propertyName: 'ABC Property',
        revLeasingScore: 678,
        location: 'Lorem ipsum property address here',
        units: 500,
        rlsDeliveryDate: '4/11/25',
    },
    {
        propertyName: 'ABC Property',
        revLeasingScore: 238,
        location: 'Lorem ipsum property address here',
        units: 500,
        rlsDeliveryDate: '4/11/25',
    },
    {
        propertyName: 'ABC Property',
        revLeasingScore: 678,
        location: 'Lorem ipsum property address here',
        units: 500,
        rlsDeliveryDate: '4/11/25',
    },
];


const StyledTableCell = styled(TableCell)(({ theme }) => ({
    fontWeight: 500,
    fontSize: '14px',
    fontFamily: 'Montserrat, sans-serif',
    color: '#000000',
    borderRight: '1px solid #00000033',
    backgroundColor: '#F9FAFB',
    textAlign: 'left'
}));

const StyledTableDataCell = styled(TableCell)(({ theme }) => ({
    fontWeight: 400,
    fontSize: '14px',
    fontFamily: 'Montserrat, sans-serif',
    color: '#000000',
    borderRight: '1px solid #00000033',
    textAlign: 'left'
}));

export default function PortfolioTable() {

    return (
        <>
            <div className='flex flex-col items-start justify-between gap-3 px-4 py-3 rounded-t-2xl border border-dark-silver bg-dark-silver xs:items-center xs:flex-row'>
                <h2 className='text-white font-medium text-sm xs:text-base md:text-lg lg:text-xl'>
                    RLS Rated Properties
                </h2>
                <button
                    className='px-3 py-2 rounded-lg cursor-pointer text-xs font-normal text-eerie-black bg-white border border-black/20 flex items-center justify-between gap-3 xs:text-base'>
                    Filter by State
                    <FaChevronDown />
                </button>
            </div>

            <div className='border border-black/20 rounded-b-2xl w-[94vw] sm:w-auto overflow-x-auto'>
                <Paper sx={{ width: '100%', height: '100%' }}>
                    <TableContainer sx={{
                        maxHeight: '80dvh',
                        // minWidth: 800,
                        scrollbarWidth: 'none',
                        '&::-webkit-scrollbar': {
                            display: 'none'
                        },
                    }}>
                        <Table stickyHeader aria-label="sticky table">
                            <TableHead>
                                <TableRow>
                                    {columns.map((column) => (
                                        <StyledTableCell
                                            key={column.id}
                                            align={'left'}
                                            style={{ minWidth: column.minWidth || 160 }}
                                        >
                                            {column.label}
                                        </StyledTableCell>
                                    ))}
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {rows.map((row, rowIndex) => (
                                    <TableRow hover role="checkbox" tabIndex={-1} key={rowIndex}>
                                        {columns.map((column) => {
                                            const value = row[column.id];

                                            // Conditional styling for revLeasingScore
                                            let cellStyle = {};
                                            if (column.id === 'revLeasingScore') {
                                                cellStyle = {
                                                    fontSize: '18px',
                                                    fontWeight: 500,
                                                };
                                                if (value >= 500) {
                                                    cellStyle.color = '#15682B';
                                                } else if (value < 250) {
                                                    cellStyle.color = '#FF4A4A';
                                                } else {
                                                    cellStyle.color = '#F07800';
                                                }
                                            }

                                            return (
                                                <StyledTableDataCell
                                                    key={column.id}
                                                    align={column.align}
                                                    style={cellStyle}
                                                >
                                                    {column.format && typeof value === 'number' ? column.format(value) : value}
                                                </StyledTableDataCell>
                                            );
                                        })}
                                    </TableRow>
                                ))}

                            </TableBody>
                        </Table>
                    </TableContainer>
                </Paper>
            </div>
        </>
    )
}
