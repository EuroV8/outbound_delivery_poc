sap.ui.define([], function() {
    "use strict";
    return {
        getUserInfoService() {
            return new Promise(resolve => sap.ui.require([
                "sap/ushell/library"
            ], sapUshellLib => {
                const Container = sapUshellLib.Container;
                Container.getServiceAsync("UserInfo").then(service => {
                    resolve(service);
                });
            }));
        },
        getUserId() {
            return this.getUserInfoService().then(service => {
                return service.getId();
            });
        }
    };
});