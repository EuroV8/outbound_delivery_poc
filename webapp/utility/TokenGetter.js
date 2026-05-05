sap.ui.define([], function() {
    "use strict";
    return {
        fetchCsrfToken(sUrl) {
            return new Promise((resolve, reject) => {
                // Add a unique query parameter to the URL to prevent caching
                const urlWithNoCache = `${sUrl}?_=${new Date().getTime()}`;
                
                $.ajax({
                    url: urlWithNoCache,
                    type: "GET",
                    headers: {
                        "X-CSRF-Token": "Fetch",
                        "Cache-Control": "no-cache", // Disable caching
                        "Pragma": "no-cache" // Disable caching
                    },
                    success: function(data, textStatus, jqXHR) {
                        const csrfToken = jqXHR.getResponseHeader("X-CSRF-Token");
                        resolve(csrfToken);
                    },
                    error: function(jqXHR, textStatus, errorThrown) {
                        reject("Error while fetching CSRF token: " + errorThrown);
                    }
                });
            });
        }
    };
});