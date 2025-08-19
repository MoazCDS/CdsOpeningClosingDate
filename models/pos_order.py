from odoo import models, fields, api
from datetime import datetime

class PosOrder(models.Model):
    _inherit = 'pos.order'

    opening_date = fields.Datetime(readonly=True)
    closing_date = fields.Datetime(readonly=True)