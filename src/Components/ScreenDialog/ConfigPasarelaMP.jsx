import React, { useState, useContext, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogActions,
  Button,
  Table,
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
import ConfigPasarelaMPSucursales from "./ConfigPasarelaMPSucursales";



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

  const [datosServidor, setDatosServidor] = useState(null)
  const [access_token, setAccess_token] = useState(null)

  const [verSucursales, setVerSucursales] = useState(false)


  useEffect(() => {
    if (openDialog) {
      console.log("revisar vinculación de pasarela MP")
      PasarelaPagoMP.tieneVinculacion((datos) => {
        console.log("datosServidor", datos.info)
        //   setDatosServidor(datos.info)
        if (datos.info.access_token) {
          setDatosServidor(datos.info)
        }
      }, (error) => {
        console.log("poniendo en false")
        setDatosServidor(false)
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
        Pasarela de pago MP
      </DialogTitle>
      <DialogContent>

        <Grid container item xs={12} sm={12} md={12} lg={12}>

          <Grid item xs={12} sm={12} md={12} lg={12}>

            <Typography>
              Vinculacion
            </Typography>

            {!datosServidor && <Chip label="No vinculada" color="error" />}
            {datosServidor && <Chip label="Vinculada" color="success" />}

            {!datosServidor && (
              <SmallButton
                textButton={"vincular"}
                isDisabled={datosServidor !== false}
                actionButton={() => {
                  PasarelaPagoMP.getLinkVinculacion((link, data, vinculado) => {
                    if (vinculado) {
                      showMessage("La pasarela ya se encuentra vinculada")
                      return
                    }
                    window.open(link, "_blank")
                    setOpenDialog(false)
                  }, (error) => {
                    showMessage(error)
                  })
                }} />
            )}

          </Grid>


          <Grid item xs={12} sm={12} md={12} lg={12}>
            <br />
            <SmallButton
              textButton={"Ver sucursales"}
              actionButton={() => {
                setVerSucursales(true)
              }}
            />

            <ConfigPasarelaMPSucursales
              openDialog={verSucursales}
              setOpenDialog={setVerSucursales}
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

