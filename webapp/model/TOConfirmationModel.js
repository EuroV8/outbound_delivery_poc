sap.ui.define([
    "sap/ui/model/odata/v2/ODataModel",
    "sap/m/MessageBox"
], function (ODataModel, MessageBox) {
    "use strict";

    return {
        createLTAPConfTable(oData) {
            return {
                Tanum: oData.Tanum,
                Tapos: oData.Tapos,
                Squit: true,
                Nista: oData.Nista,
                Ndifa: oData.Ndifa,
                Rista: oData.Rista,
                Rdifa: oData.Rdifa,
                Kznul: oData.Kznul,
                Pista: oData.Pista,
                Altme: "PC",
                Kzdif: oData.Kzdif,
                Lenum: oData.Lenum,
                Vquit: oData.Vquit,
                Pickm: oData.Pickm,
                Diffm: oData.Diffm,
                Restm: oData.Restm,
                Bquit: oData.Bquit,
                Lqnum: oData.Lqnum,
                Charg: oData.Charg,
                Sobkz: oData.Sobkz,
                Sonum: oData.Sonum,
                Nlpla: "",
                Nppos: oData.Nppos,
                Papos: oData.Papos,
                Nquit: oData.Nquit,
                Rquit: oData.Rquit,
                Parti: oData.Parti
            };
        },
        async confirmTO(warehousenum, tonum, ordertoitems){
            try {
                const sServiceUrl = "/sap/opu/odata/sap/ZLIV_OT_SRV/";
                const oModel = new ODataModel({serviceUrl: sServiceUrl, tokenHandling:"skipServerCache"});

                var payload = {
                    warehousenum: warehousenum,
                    tonum: tonum,
                    ordertoitems: [ordertoitems]
                };
                
                oModel.create("/TransfOrdHeaderSet", payload,{
                    success: function(data){
                        console.log("Transfer Order confirmed successfully:", data);
                    },
                    error: function(error){
                        console.error("Failed to confirm Transfer Order:", error);
                        var oMessage= JSON.parse(error.responseText).error.message.value;
                        MessageBox.error(oMessage);
                    }
                });
            } catch (error) {
                console.error("Error in confirmTO:", error);
            }
        },
        getLtapConf(Tanum, Tapos, Lgnum) {
            return new Promise((resolve, reject) => {
                var sServiceUrl = "/sap/opu/odata/sap/ZLIV_OT_SRV/";
                var oModel = new ODataModel(sServiceUrl);
                var sPath = `/LTAPConfSet(Tanum='${Tanum}',Tapos='${Tapos}',Lgnum='${Lgnum}')?$format=json`;
                oModel.read(sPath, {
                    success: function(oData) {
                        resolve(this.createLTAPConfTable(oData));
                    }.bind(this),
                    error: function(oError) {
                        console.error("OData call failed", oError);
                        reject(oError);
                    }
                });
            });
        },
        handleODataResponse(oData) {
            var oResponseData = oData.d;
            console.log("Response Data:", oResponseData);
        }
    };
});