sap.ui.define([
    /* ------ Modules ------ */
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "ui5/livraisons/model/TOListModel",
    "sap/ui/core/routing/History",
    "sap/m/MessageToast",
 ], (Controller,MessageToast,TOListModel,History) => {
    "use strict";
 
    return Controller.extend("ui5.livraisons.controller.TOList", {
        onInit(){
            // Create JSON model and set it to the view
            var oModel = TOListModel.createTOListModel();
            this.getView().setModel(oModel);
            const oRouter = this.getOwnerComponent().getRouter();
            oRouter.getRoute("ordres_prel").attachPatternMatched(this.onObjectMatched, this);
        },

        onObjectMatched: function (oEvent) {
            this.sDeliveryNumber = oEvent.getParameter("arguments").deliveryNumber;
            //this.getView().byId("deliveryNumberText").setText(sDeliveryNumber);
        },

        onGoBack(){
            const oHistory = History.getInstance();
			const sPreviousHash = oHistory.getPreviousHash();

			if (sPreviousHash !== undefined) {
				window.history.go(-1);
			} else {
				const oRouter = this.getOwnerComponent().getRouter();
				oRouter.navTo("launchpad", {}, true);
			}
            //const oRouter = this.getOwnerComponent().getRouter();
            //oRouter.navTo("ordres_prel", {deliveryNumber : this.sDeliveryNumber});
        },

        onSelect(){
            MessageToast.show("Sélectionné");
        },

        onSelectRow(oEvent) {
            var oSelectedItem = oEvent.getParameter("listItem") || oEvent.getSource();
            var oContext = oSelectedItem.getBindingContext();
            var sPath = oContext.getPath();
            var oSelectedData = this.getView().getModel().getProperty(sPath);
            
            console.log("Selected Delivery:", oSelectedData);
        }
    });
 });