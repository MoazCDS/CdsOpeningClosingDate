/** @odoo-module **/

import { patch } from "@web/core/utils/patch";
import { PaymentScreen } from "@point_of_sale/app/screens/payment_screen/payment_screen";
import { PosStore } from "@point_of_sale/app/store/pos_store";
import { PosOrder } from "@point_of_sale/app/models/pos_order";
import { usePos } from "@point_of_sale/app/store/pos_hook";

patch(PaymentScreen.prototype, {
    setup() {
        super.setup();
        this.pos = usePos();
    },

    async validateOrder(isForceValidate) {
        const order = this.pos.get_order();
        if (order) {
            order.setClosingDate();
        }
        return await super.validateOrder(...arguments);
    }
});

patch(PosStore.prototype, {
    async addLineToOrder() {
        const order = this.get_order();
        if (order && !order.opening_date) {
            order.setOpeningDate()
        }
        super.addLineToOrder(...arguments);
    }
});

patch(PosOrder.prototype, {
    setClosingDate() {
        const now = new Date();
        const formatted =
            now.getFullYear() + "-" +
            String(now.getMonth() + 1).padStart(2, "0") + "-" +
            String(now.getDate()).padStart(2, "0") + " " +
            String(now.getHours()).padStart(2, "0") + ":" +
            String(now.getMinutes()).padStart(2, "0") + ":" +
            String(now.getSeconds()).padStart(2, "0");
        this.closing_date = formatted;
    },

    setOpeningDate() {
        const now = new Date();
        const formatted =
            now.getFullYear() + "-" +
            String(now.getMonth() + 1).padStart(2, "0") + "-" +
            String(now.getDate()).padStart(2, "0") + " " +
            String(now.getHours()).padStart(2, "0") + ":" +
            String(now.getMinutes()).padStart(2, "0") + ":" +
            String(now.getSeconds()).padStart(2, "0");
        this.opening_date = formatted;
    }
})