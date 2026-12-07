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
import PasarelaPago from "../../Models/PasarelaPago";
import TransaccionesPasarelaPago from "./TransaccionesPasarelaPago";


import ConfigPasarelaGetnet from "./ConfigPasarelaGetnet";
import ConfigPasarelaMP from "./ConfigPasarelaMP";
import TiposPasarelaPago from "../../definitions/TiposPasarelaPago";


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


  const [verConfigPasarelaGetnet, setVerConfigPasarelaGetnet] = useState(false)
  const [verConfigPasarelaMP, setVerConfigPasarelaMP] = useState(false)

  const [pasarelaSeleccionada, setPasarelaSeleccionada] = useState(null)

  useEffect(() => {
    if (pasarelaSeleccionada === TiposPasarelaPago.GETNET) {
      setVerConfigPasarelaGetnet(true)
    }
    if (pasarelaSeleccionada === TiposPasarelaPago.MP) {
      setVerConfigPasarelaMP(true)
    }
  }, [pasarelaSeleccionada])

  return (
    <Dialog
      open={openDialog}
      onClose={() => {
        setOpenDialog(false)
      }}
      maxWidth="lg"
    >
      <DialogTitle>
        Seleccionar Pasarela de pago
      </DialogTitle>
      <DialogContent>

        <Grid container item xs={12} sm={12} md={12} lg={12}>

          <ConfigPasarelaGetnet
            openDialog={verConfigPasarelaGetnet}
            setOpenDialog={setVerConfigPasarelaGetnet}
          />
          <ConfigPasarelaMP
            openDialog={verConfigPasarelaMP}
            setOpenDialog={setVerConfigPasarelaMP}
          />


          <Grid item xs={12} sm={12} md={12} lg={12}>
            <SmallButton
              textButton="Configurar pasarela Getnet"
              actionButton={() => {
                setVerConfigPasarelaGetnet(true)
                setVerConfigPasarelaMP(false)
                setPasarelaSeleccionada(TiposPasarelaPago.GETNET)
              }}
            />
          </Grid>
          <Grid item xs={12} sm={12} md={12} lg={12}>
            <SmallButton
              textButton="Configurar pasarela MP"
              actionButton={() => {
                setVerConfigPasarelaMP(true)
                setVerConfigPasarelaGetnet(false)
                setPasarelaSeleccionada(TiposPasarelaPago.MP)
              }}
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

