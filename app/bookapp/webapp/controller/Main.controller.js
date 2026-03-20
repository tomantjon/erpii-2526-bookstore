sap.ui.define(["sap/ui/core/mvc/Controller"], (Controller) => {
  "use strict";

  return Controller.extend("my.bookshop.fe.bookapp.controller.Main", {
    onInit() {},
    handleItemPressed: function (oEvent) {
      let oContext = oEvent.getSource().getBindingContext();
      //get the BookID from the bound context item
      let iBookID = oContext.getProperty("ID");

      let oRouter = this.getOwnerComponent().getRouter();
      oRouter.navTo("BookDetailRoute", { bookID: iBookID });
    },
  });
});
