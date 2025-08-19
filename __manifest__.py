{
    'name': 'Opening Closing Date',
    'version': '1.0',
    'category': '',
    'description': '',
    'author': '',
    'depends': ['point_of_sale'],
    'data': [
        "views/pos_order_view.xml",
    ],
    'qweb': [],
    'installable': True,
    'auto_install': False,
    'assets': {
        'point_of_sale._assets_pos': [
            'cds_opening_closing_date/static/src/app/opening_closing_date/opening_closing_date.js',
        ],
    },
}