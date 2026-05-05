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
    var prefixId;
	var oScanResultText;
	return Controller.extend("ui5.livraisons.controller.ScanCode", {
        onScan(oEvent){
            BarcodeScanner.scan(
                function(mResult){
                    if(!mResult.cancelled){
                        this.getView().byId("codeInputBox").setValue(mResult.text);
                        this.getCodeAndNavigate();
                    }
                },
                function(Error){
                    alert("Scan échoué: " + Error);
                }
            );
        },
        getCodeAndNavigate(){
            var oInputBox = this.getView().byId("codeInputBox");
            var handlingUnitNumber = oInputBox.getValue();
            oInputBox.setValue("");

            const oRouter = this.getOwnerComponent().getRouter();
            oRouter.navTo("itemList", {huNumber : handlingUnitNumber});
        },
        onGoBack(){
            this.getView().byId("codeInputBox").setValue("");
            const oRouter = this.getOwnerComponent().getRouter();
            oRouter.navTo("startPackingLaunchpad");
        }
    });
});