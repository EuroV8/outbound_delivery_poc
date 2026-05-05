sap.ui.define([
    /* ------ Modules ------ */
    "sap/ui/core/mvc/Controller",
    "ui5/livraisons/model/HandlingUnitModel",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageBox",
    "sap/m/MessageToast",
    "sap/ui/core/routing/History"
 ], (Controller,
	HandlingUnitModel,
	JSONModel,
	MessageBox,
	MessageToast) => {
    "use strict";
 
    return Controller.extend("ui5.livraisons.controller.ItemList", {
        onInit(){
            this._previousSelectedItemHeader = null;
            this._hideAllItemLists();

            const oRouter = this.getOwnerComponent().getRouter();
            oRouter.getRoute("itemList").attachPatternMatched(this.onObjectMatched, this);
        },
        getHandlingUnitByNumber(huNumber) {
            var oData = HandlingUnitModel.createHandlingUnitModel().getData();
            var oHandlingUnit = oData.handlingUnits.find(hu => hu.huNumber === huNumber);
            return new JSONModel(oHandlingUnit ? oHandlingUnit : {});
        },
        onObjectMatched(oEvent) {
            var oArgs = oEvent.getParameter("arguments");
            var sHandlingUnitNumber = oArgs.huNumber; 
            
            var oSingleHUModel = this.getHandlingUnitByNumber(sHandlingUnitNumber);
            this.getView().setModel(oSingleHUModel, "handlingUnit");
            
            this.getView().getModel("handlingUnit").setProperty("/huNumber", sHandlingUnitNumber);
            oSingleHUModel.setProperty("/selectedContentNumber", "");
            oSingleHUModel.setProperty("/selectedArticleNr", "");

            this._onPopState = this.onGoBack.bind(this);
    		window.addEventListener("popstate", this._onPopState);
        },
        batchVisible(sBatchNumber) {
            return !!sBatchNumber; //returns true if sBatchNumber is not null, undefined, or an empty string
        },
        onGoBack(){
            this._hideAllItemLists();
            window.removeEventListener("popstate", this._onPopState);
            this.getOwnerComponent().getRouter().navTo("packingLaunchpad", {});
        },
        onSelectRow(oEvent) {
  
            var oSelectedItem = oEvent.getParameter("listItem");
            
            var oList = oSelectedItem.getParent().getParent().getParent();
            var sPath = oList.getBindingContextPath();
            var oNestedList = oList.getContent()[0].getItems()[1];

            var bVisible = oNestedList.getVisible();

            if(!bVisible) {
                oNestedList.bindItems({
                    path: sPath + "/articles",
                    model: "handlingUnit",
                    template: oNestedList.getBindingInfo("items").template
                });
            }
            oNestedList.setVisible(!bVisible);
        },
        onItemSelect(oEvent){
            var oSelectedItem = oEvent.getSource();
            var oContext = oSelectedItem.getBindingContext("handlingUnit");
            
            if(this._previousSelectedItemHeader) {
                this._previousSelectedItemHeader.removeStyleClass("darkerBlueBoxBackground");
                this._previousSelectedItemHeader.addStyleClass("greyBoxBackground");
            }
            var oHeader = oSelectedItem.getContent()[0].getItems()[0];
            oHeader.removeStyleClass("greyBoxBackground");
            oHeader.addStyleClass("darkerBlueBoxBackground");
            
            // Update the reference to the currently selected item's header
            this._previousSelectedItemHeader = oHeader;

            var sPath = oContext.getPath();
            var segments = sPath.split("/");
            segments.splice(-2, 2); //removing the last two segments
            var newPath = segments.join("/");
            var sContentNumber = this.getView().getModel("handlingUnit").getProperty(newPath + "/contentNumber");

            var sArticleNr = oContext.getProperty("articleNr");
            
            //TODO: remove debug
            //console.log("contentPath : " + newPath + "\ncontent nr : " + sContentNumber + "\nArticle nr : " + sArticleNr);

            var oModel = this.getView().getModel("handlingUnit");
            oModel.setProperty("/selectedContentNumber", sContentNumber);
            oModel.setProperty("/selectedArticleNr", sArticleNr);
        },
        batchVisible(sBatchNumber) {
            return !!sBatchNumber; //true if sBatchNumber is not null, undefined or an empty string
        },
        onDeleteItemPress(oEvent){
            var that = this;
            var oModel = that.getView().getModel("handlingUnit");
            var sContentNumber = oModel.getProperty("/selectedContentNumber");
            
            if(sContentNumber != ""){
                var aContents = oModel.getData().contents;
                var oContent = aContents.find(content => content.contentNumber === sContentNumber);
                var oArticle, sArticleName = "";
                var sArticleNr = oModel.getProperty("/selectedArticleNr");
                if (oContent) {
                    oArticle = oContent.articles.find(article => article.articleNr === sArticleNr);
                    if (oArticle) {
                        sArticleName = oArticle.articleName; 
                    }
                }

                MessageBox.confirm("Supprimer article '" + sArticleName + "' ?", {
                    title: "Suppression",
                    actions: [MessageBox.Action.YES, MessageBox.Action.NO],
                    onClose(sAction) {
                        if(sAction === MessageBox.Action.YES){
                            var aContents = oModel.getData().contents;
                            var oContent = aContents.find(content => content.contentNumber === sContentNumber);
                            if (oContent) {
                                var iArticleIndex = oContent.articles.findIndex(article => article.articleNr === sArticleNr);
                                if (iArticleIndex !== -1) {
                                    //removing the article from the articles array
                                    oContent.articles.splice(iArticleIndex, 1);
                                    oModel.refresh();
                                }
                            }
                            oModel.setProperty("/selectedContentNumber", ""); //resetting so that it fails if reused
                            oModel.setProperty("selectedArticleNr", "");
                            MessageToast.show("Article supprimé");
                        }
                    }
                });
            }
            else{
                MessageToast.show("Aucun article sélectionné!");
            }
        },
        onAddItemPress(){
            this._hideAllItemLists();
            window.removeEventListener("popstate", this._onPopState);
            const oRouter = this.getOwnerComponent().getRouter();
            oRouter.navTo("addItemLaunchpad",  {huNumber : this.getView().getModel("handlingUnit").getProperty("/huNumber")});
        },
        onConfirm(){
            var huNumber = this.getView().getModel("handlingUnit").getProperty("/huNumber");

            MessageToast.show("En cours d'implémentation");
            MessageBox.confirm("Finir packing pour l'UM n°" + huNumber + " ?", {
                title: "Fin du packing",
                actions: [MessageBox.Action.YES, MessageBox.Action.NO],
                onClose(sAction) {
                    if(sAction === MessageBox.Action.YES){
                        //TODO: call goods issue post BAPI here
                        MessageToast.show("Packing pour l'UM n°" + huNumber + " terminé!");
                    }
                }
            });
        },
        handleRefresh() {
            // Step 1: Fetch new data or update the model locally
            var sHandlingUnitNumber = this.getView().getModel("handlingUnit").getProperty("/huNumber");
            var oNewDataModel = this.getHandlingUnitByNumber(sHandlingUnitNumber);
        
            // Step 2: Set the updated model on the view and refresh it
            this.getView().setModel(oNewDataModel, "handlingUnit");
            this.getView().getModel("handlingUnit").refresh();
        
            // Step 3: Rebind lists or tables if necessary
            var oList = this.byId("handlingUnitList");
            oList.bindItems({
                path: "handlingUnit>/contents",
                template: oList.getBindingInfo("items").template
            });
        
            // Step 4: Manually update any UI elements if necessary
            // Example: Update a text element with the new number of items
            // this.byId("itemCountText").setText("Items: " + oNewDataModel.getData().contents.length);
        
            // End the pull to refresh animation
            var oPullToRefresh = this.byId("pullToRefresh");
            if (oPullToRefresh) {
                oPullToRefresh.hide();
            }
            this.getView().getModel("handlingUnit").refresh();
            // Optionally, show a message toast to indicate completion
            sap.m.MessageToast.show("Liste rafraîchie!");
        },
        //TODO: implement this in the TO list view
        _hideAllItemLists() {
            var oList = this.byId("handlingUnitList");
            var aItems = oList.getItems();
        
            aItems.forEach(item => {
                var oNestedList = item.getContent()[0].findAggregatedObjects(true, obj => obj instanceof sap.m.List);
                if (oNestedList && oNestedList.length > 0) {
                    oNestedList[0].setVisible(false);
                }
            });
        }
    });
    
 });