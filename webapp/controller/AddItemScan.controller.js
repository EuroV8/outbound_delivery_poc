sap.ui.define([
	"sap/ui/core/mvc/Controller",
    "sap/ui/core/Element",
    "sap/m/MessageToast",
    "sap/m/MessageBox",
    "sap/ndc/BarcodeScanner"
], function(
	Controller, Element, MessageToast, MessageBox, BarcodeScanner
) {
	"use strict";
	return Controller.extend("ui5.livraisons.controller.AddItemScan", {
		_handlingUnitNumber : null,
        onInit() {
            const oRouter = this.getOwnerComponent().getRouter();
            oRouter.getRoute("addItemScan").attachPatternMatched(this._onObjectMatched, this);
        },
        onExit(){
            this.getView().byId("confirmButton").setProperty("enabled", false);
        },
        _onObjectMatched(oEvent) {
			var oArgs = oEvent.getParameter("arguments");
            this._handlingUnitNumber = oArgs.huNumber;

            this._onPopState = this.onGoBack.bind(this);
    		window.addEventListener("popstate", this._onPopState);
		},
		onScan(oEvent){
            BarcodeScanner.scan(
                function(mResult){
                    if(!mResult.cancelled){
                        this.getView().byId("codeInputBox").setValue(mResult.text);
                        this.getCodeAndNavigate();
                    }
                },
                function(Error){
                    alert("Scanning failed: " + Error);
                }
            );
        },
        getCodeAndNavigate(){
            //TODO: Implement adding logic
            var oInputBox = this.getView().byId("codeInputBox");
            var itemNumber = oInputBox.getValue();
            oInputBox.setValue("");

            window.removeEventListener("popstate", this._onPopState);
            const oRouter = this.getOwnerComponent().getRouter();
            oRouter.navTo("itemList", {huNumber : this._handlingUnitNumber});
        },
        onGoBack(){
            this.getView().byId("codeInputBox").setValue("");

            window.removeEventListener("popstate", this._onPopState);
            const oRouter = this.getOwnerComponent().getRouter();
            oRouter.navTo("addItemLaunchpad", {huNumber : this._handlingUnitNumber});
        }
    });
});