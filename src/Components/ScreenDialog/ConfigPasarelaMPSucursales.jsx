import React, { useState, useContext, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogActions,
  Button,
  Table,
  TableContainer,
  Paper,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  DialogTitle,
  Grid,
  Typography,
  TextField,
  Chip
} from "@mui/material";
import SystemHelper from "../../Helpers/System";
import SmallButton from "../Elements/SmallButton";
import System from "../../Helpers/System";
import TecladoPrecio from "../Teclados/TecladoPrecio";
import MainButton from "../Elements/MainButton";
import TableSelecSubFamily from "../BoxOptionsLite/TableSelect/TableSelecSubFamily";
import TableSelecProductNML from "../BoxOptionsLite/TableSelect/TableSelecProductNML";
import { SelectedOptionsContext } from "../Context/SelectedOptionsProvider";
import { extraDefault, extraDefaultLlevar } from "../../Types/TExtra";
import Product from "../../Models/Product";
import TableSelecProductFromList from "../BoxOptionsLite/TableSelect/TableSelecProductFromList";
import SmallGrayButton from "../Elements/SmallGrayButton";
import SmallDangerButton from "../Elements/SmallDangerButton";
import Client from "../../Models/Client";
import ModelConfig from "../../Models/ModelConfig";
import TouchInputName from "../TouchElements/TouchInputName";
import TouchInputGenerico from "../TouchElements/TouchInputGenerico";
import InputCheckbox from "../Elements/Compuestos/InputCheckbox";
import TransaccionesPasarelaPago from "./TransaccionesPasarelaPago";
import PasarelaPagoMP from "../../Models/PasarelaPagoMP";
import ConfigPasarelaMPCajas from "./ConfigPasarelaMPCajas";



export default ({
  openDialog,
  setOpenDialog,
}) => {

  const {
    cliente,
    setCliente,
    showPrintButton,
    setShowPrintButton,
    suspenderYRecuperar,
    setSuspenderYRecuperar,
    showAlert,
    showLoading,
    hideLoading,
    showConfirm,
    showMessage,
    sales,
    salesData,
    setAskLastSale,
    clearSalesData,
    addToSalesData,
    setShowDialogSelectClient,
    setSalesData
  } = useContext(SelectedOptionsContext);

  const [sucursales, setSucursales] = useState([])
  const [sucursalSeleccionada, setSucursalSeleccionada] = useState([])
  const [verCajas, setVerCajas] = useState(false)

  useEffect(() => {
    if (openDialog) {
      console.log("revisar vinculación de pasarela MP")
      PasarelaPagoMP.getSucursales((datos) => {
        console.log("datosServidor", datos)
        //   setDatosServidor(datos.info)
        if (datos.info) {
          setSucursales(datos.info)
        }
      }, (error) => {
        console.log("poniendo en false")
        showMessage(error)
      })
    }
  }, [openDialog])


  return (
    <Dialog
      open={openDialog}
      onClose={() => {
        setOpenDialog(false)
      }}
      maxWidth="lg"
    >
      <DialogTitle>
        Sucursales MP
      </DialogTitle>
      <DialogContent>

        <Grid container item xs={12} sm={12} md={12} lg={12}>

          <Grid item xs={12} sm={12} md={12} lg={12}>



            <TableContainer
              component={Paper}
            // style={{
            //   overflowX: "auto"
            // }}
            >
              <Table>
                <TableHead sx={{
                  background: "#859398",
                  // height: "30%"
                  // height: "60px"
                }}>
                  <TableRow>
                    <TableCell sx={{
                      textAlign: "center"
                    }}>
                      Codigo
                    </TableCell>
                    <TableCell>Nombre</TableCell>
                    <TableCell>Acciones</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody style={{
                  // maxHeight: "400px",
                  // maxHeight: "200px",
                  // overflowY: "auto"
                }}>
                  {sucursales.map((sucursal, ix) => (
                    <TableRow>
                      <TableCell>
                        <Typography
                          key={ix}
                        >{sucursal.id}</Typography>
                      </TableCell>
                      <TableCell>
                        <Typography
                          key={ix}
                        >{sucursal.name}</Typography>
                      </TableCell>
                      <TableCell>
                        <SmallButton textButton={"Ver cajas"} actionButton={() => {
                          setSucursalSeleccionada(sucursal.id)
                          setVerCajas(true)
                        }} />
                      </TableCell>
                    </TableRow>
                  )
                  )}
                </TableBody>
              </Table>
            </TableContainer>
            <ConfigPasarelaMPCajas
              openDialog={verCajas}
              setOpenDialog={setVerCajas}
              idSucursal={sucursalSeleccionada}
            />
          </Grid>


        </Grid>

      </DialogContent>
      <DialogActions>

        <Button onClick={() => {
          setOpenDialog(false)
        }}>Volver</Button>
      </DialogActions>
    </Dialog>
  );
};

