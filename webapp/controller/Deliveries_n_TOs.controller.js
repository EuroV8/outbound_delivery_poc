sap.ui.define([
    /* ------ Modules ------ */
    "sap/ui/core/mvc/Controller",
    "ui5/livraisons/model/DeliveryListModel",
    "sap/m/MessageToast"
 ], (Controller, DeliveryListModel, MessageToast) => {
    "use strict";
 
    return Controller.extend("ui5.livraisons.controller.Deliveries_n_TOs", {
        _sDeliveryNumber: null,
        onInit(){
            var oDeliveryListModel = DeliveryListModel.createDeliveryListModel();
            this.getView().setModel(oDeliveryListModel, "deliveryListModel");
        
            const oRouter = this.getOwnerComponent().getRouter();
            oRouter.getRoute("deliveries_n_tos").attachPatternMatched(this._onObjectMatched, this);
        
            this._hideAllTOLists();
        },
        _onObjectMatched(){              
            //reload the list
            var oDeliveryListModel = DeliveryListModel.createDeliveryListModel();
            this.getView().setModel(oDeliveryListModel, "deliveryListModel");

            this._onPopState = this.onGoBack.bind(this);
    		window.addEventListener("popstate", this._onPopState);
        },
        onGoBack(){
            window.removeEventListener("popstate", this._onPopState);
            this._hideAllTOLists();
            const oRouter = this.getOwnerComponent().getRouter();
            oRouter.navTo("launchpad");
        },
        onSelectRow(oEvent){
            var oList = oEvent.getSource();
            var oSelectedItem = oEvent.getParameter("listItem");
            var oContext = oSelectedItem.getBindingContext("deliveryListModel");
            this._sDeliveryNumber = oContext.getProperty("deliveryNumber");
        
            var oVBox = oSelectedItem.getContent()[0];
            var oTOList = oVBox.getItems()[1];
        
            if(!(oTOList.getVisible())){
                oList.getItems().forEach(function (item) {
                    var oNestedList = item.getContent()[0].getItems()[1];
                    oNestedList.setVisible(false);
                });
        
                oTOList.bindItems({
                    path: "deliveryListModel>transportOrders",
                    template: new sap.m.StandardListItem({
                        title: "OP {deliveryListModel>toNumberDisplay} / Poste {deliveryListModel>toItemNrDisplay}",
                        description: "{deliveryListModel>quantity} {deliveryListModel>unit} | {deliveryListModel>articleName}",
                        type: "Active",
                        press: this.onTOSelect.bind(this)
                    })
                });
        
                oTOList.setVisible(true);
            } else {
                oTOList.setVisible(false);
            }
        },
        onTOSelect(oEvent) {
            var oSelectedItem = oEvent.getSource();
            var oContext = oSelectedItem.getBindingContext("deliveryListModel");
            var sArticleName = oContext.getProperty("articleName");
            var sToNumber = oContext.getProperty("toNumber");
            var sToItemNr = oContext.getProperty("toItemNr");
            var sLocation = oContext.getProperty("location");
            var iDesiredQuantity = oContext.getProperty("quantity");
            var sWarehouseNumber = oContext.getProperty("warehouseNr");
            
            window.removeEventListener("popstate", this._onPopState);
            const oRouter = this.getOwnerComponent().getRouter();
            oRouter.navTo("toConfirmation", {
                articleName: sArticleName,
                deliveryNumber: this._sDeliveryNumber,
                toNumber: sToNumber,
                toItemNumber: sToItemNr,
                location: sLocation,
                desiredQuantity: iDesiredQuantity,
                warehouseNr: sWarehouseNumber
            });
        },
        _hideAllTOLists() {
            var oList = this.byId("deliveryList");
            var aItems = oList.getItems();
      
            aItems.forEach(item => {
              var oTOList = item.getParent().getItems().find(listItem => listItem.getId().includes("toList"));
              if(oTOList) {
                oTOList.setVisible(!oTOList.getVisible());
              }
            });
        },
        handleRefresh(){
            setTimeout(function () {
                this._hideAllTOLists();
                var oDeliveryListModel = DeliveryListModel.createDeliveryListModel();
                this.getView().setModel(oDeliveryListModel, "deliveryListModel");
                this.byId("pullToRefresh").hide();
                MessageToast.show("Liste rafraîchie!");
            }.bind(this), 100);
        }
    });
 });