sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "ui5/livraisons/utility/UserInfoServices",
    "ui5/livraisons/model/TOConfirmationModel"
], function(Controller,
	MessageToast,
	UserInfoServices,
	TOConfirmationModel) {
    "use strict";

    return Controller.extend("ui5.livraisons.controller.TOConfirmation", {
        onInit(){
            const oRouter = this.getOwnerComponent().getRouter();
            oRouter.getRoute("toConfirmation").attachPatternMatched(this.onObjectMatched, this);
        },
        onObjectMatched(oEvent) {
            var oArgs = oEvent.getParameter("arguments");
            this.routeArguments = oEvent.getParameter("arguments");
            
            this.sArticleName = oArgs.articleName;
            this.sDeliveryNumber = oArgs.deliveryNumber; 
            this.sTONumber = parseInt(oArgs.toNumber, 10).toString();
            this.sLocation = oArgs.location;
            this.sDesiredQuantity = oArgs.desiredQuantity;
            
            this.getView().byId("articleNameText").setText(this.sArticleName);
            this.getView().byId("deliveryNumberText").setText(this.sDeliveryNumber);
            this.getView().byId("toNumberText").setText(this.sTONumber);
            this.getView().byId("locationText").setText(this.sLocation);
            this.getView().byId("desiredQuantityText").setText(this.sDesiredQuantity);

            //binding the go-back button to work with this view
            this._onPopState = this.onGoBack.bind(this);
    		window.addEventListener("popstate", this._onPopState);
		},
        onScanLocation(oEvent) { // on input in the location box
            var sScannedLocation = oEvent.getParameter("value");
            var oScannedLocationBox = this.getView().byId("scannedLocationBox");

            if(sScannedLocation === this.sLocation){ // colour change depending on the correctness of the input
                if (oScannedLocationBox.hasStyleClass("toScannedLocationBAD")) {
                    oScannedLocationBox.removeStyleClass("toScannedLocationBAD");
                }
                oScannedLocationBox.addStyleClass("toScannedLocationOK");

                var oQuantityInputBox = this.getView().byId("quantityBox"); //input box CONTAINER
                if(oQuantityInputBox.hasStyleClass("toQtyInputOK")){ //re-enabling the confirm button if the qty is already OK and a correct location was re-input
                    this.getView().byId("confirmButton").setProperty("enabled", true);
                }
                    this.getView().byId("inputQtyBox").focus(); //input box
            } 
            else{
                oScannedLocationBox.removeStyleClass("toScannedLocationOK");
                oScannedLocationBox.addStyleClass("toScannedLocationBAD");

                this.getView().byId("confirmButton").setProperty("enabled", false); //setting to false if the quantity is OK but a wrong location was re-input
            }
        },
        onQtyInput(oEvent){
            var inputQty = parseInt(oEvent.getParameter("value"), 10); // quantity input by the user
            var oInputQtyBox = this.getView().byId("quantityBox"); // quantity input box container
            var oConfirmButton = this.getView().byId("confirmButton");
            var oScannedLocationBox = this.getView().byId("scannedLocationBox");
            
            // colour change depending on the correctness of the input, only if the location is correct
            if(inputQty === parseInt(this.sDesiredQuantity) && oScannedLocationBox.hasStyleClass("toScannedLocationOK") )
                { 
                if(oInputQtyBox.hasStyleClass("toQtyInputMORE")) {
                    oInputQtyBox.removeStyleClass("toQtyInputMORE");
                } else if (oInputQtyBox.hasStyleClass("toQtyInputLESS")) {
                    oInputQtyBox.removeStyleClass("toQtyInputLESS");
                }
                oInputQtyBox.addStyleClass("toQtyInputOK"); // setting colour to green

                oConfirmButton.setProperty("enabled", true); // enabling the button if it weren't before
            }
            else if(inputQty > this.sDesiredQuantity && oScannedLocationBox.hasStyleClass("toScannedLocationOK") )
            {
                if(oInputQtyBox.hasStyleClass("toQtyInputOK")){
                    oInputQtyBox.removeStyleClass("toQtyInputOK");
                } 
                else if(oInputQtyBox.hasStyleClass("toQtyInputLESS"))
                {
                    oInputQtyBox.removeStyleClass("toQtyInputLESS");
                }

                oInputQtyBox.addStyleClass("toQtyInputMORE");
                oConfirmButton.setProperty("enabled", true);
            }
            else if(inputQty == parseInt(this.sDesiredQuantity)) //correct qty but wrong location
            {
                if(oInputQtyBox.hasStyleClass("toQtyInputLESS"))
                {
                    oInputQtyBox.removeStyleClass("toQtyInputLESS");
                }
                oInputQtyBox.addStyleClass("toQtyInputOK"); //only setting the colour but not enabling the confirm button
            }
            else
            {
                if(oInputQtyBox.hasStyleClass("toQtyInputOK"))
                {
                    oInputQtyBox.removeStyleClass("toQtyInputOK");
                }
                else if(oInputQtyBox.hasStyleClass("toQtyInputMORE"))
                {
                    oInputQtyBox.removeStyleClass("toQtyInputMORE");
                }
                oInputQtyBox.addStyleClass("toQtyInputLESS");

                oConfirmButton.setProperty("enabled", false);
            }
        },
        async onConfirmTO(){
            var sEnteredLocation = this.getView().byId("scanLocationInputBox").getValue();
            var iPickedQuantity = parseInt(this.getView().byId("inputQtyBox").getValue(), 10);
            const oRouter = this.getOwnerComponent().getRouter();
            const oRoute = oRouter.getRoute("toConfirmation");
            const oArgs = this.routeArguments;
            const sTONumber = oArgs.toNumber;
            const sTOItemNumber = oArgs.toItemNumber;
            const sWarehouseNumber = oArgs.warehouseNr;


            //popup to warn the user that the quantity picked is greater than the expected/required value
            var oInputQtyBox = this.getView().byId("quantityBox");
            if(oInputQtyBox.hasStyleClass("toQtyInputMORE")){
                MessageToast.show("La quantité prélevée est supérieure à celle demandée, procéder?");
            }  
            
            /*======== import parameters ========*/
            UserInfoServices.getUserId().then(userId => {
                console.log("user ID :", userId);
            });
            const currentDate = new Date().toLocaleDateString('fr-FR');
            const currentTime = new Date().toLocaleTimeString('fr-FR');
            console.log("Current date : " + currentDate + "\nCurrent Time : " + currentTime);

            /*======== confirming ========*/
            TOConfirmationModel.getLtapConf(sTONumber, sTOItemNumber, sWarehouseNumber)
            .then(ltapTable => {
                //console.log("LTAP Table:", ltapTable);
                TOConfirmationModel.confirmTO(sWarehouseNumber, sTONumber, ltapTable);
            })
            .catch(error => {
                console.error("Error fetching LTAP table:", error);
            });

            this.getView().byId("confirmButton").setProperty("enabled", false); //disable the button after the confirm
            this._resetInputFields();
            
            window.removeEventListener("popstate", this._onPopState);
            oRouter.navTo("end_otconfirm");
            MessageToast.show("OT Confirmé", {duration:4000});
        },
        _resetInputFields() {
            //input boxes
            var oScannedLocationInputnBox = this.getView().byId("scanLocationInputBox");
            var oInputQtyBox = this.getView().byId("inputQtyBox");

            //hboxes (containers)
            var oScannedLocationBox = this.getView().byId("scannedLocationBox");
            var oQtyBox = this.getView().byId("quantityBox");

            oScannedLocationBox.removeStyleClass("toScannedLocation");
            oScannedLocationBox.removeStyleClass("toScannedLocationBAD");
            oScannedLocationBox.removeStyleClass("toScannedLocationOK");

            oScannedLocationBox.addStyleClass("toScannedLocation");

            
            oQtyBox.removeStyleClass("toQtyInput");
            oQtyBox.removeStyleClass("toQtyInputOK");
            oQtyBox.removeStyleClass("toQtyInputLESS");
            oQtyBox.removeStyleClass("toQtyInputMORE");

            oQtyBox.addStyleClass("toQtyInput");
        
            // Clear the values of the input boxes
            oScannedLocationInputnBox.setValue("");
            oInputQtyBox.setValue("");
        },
        onGoBack(){
            this._resetInputFields();
            this.getView().byId("confirmButton").setProperty("enabled", false);
            
            window.removeEventListener("popstate", this._onPopState);
            this.getOwnerComponent().getRouter().navTo("deliveries_n_tos", {});
        }
    });
});
