'use client';

import { useState } from 'react';
import { Trash2, Plus, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

interface LineItem {
  id: string;
  description: string;
  quantity: number;
  price: number;
}

interface InvoiceData {
  invoiceNumber: string;
  date: string;
  dueDate: string;
  clientName: string;
  clientEmail: string;
  clientAddress: string;
  yourName: string;
  yourEmail: string;
  yourAddress: string;
  items: LineItem[];
  notes: string;
  taxRate: number;
}

export default function InvoiceGenerator() {
  const [invoice, setInvoice] = useState<InvoiceData>({
    invoiceNumber: 'INV-001',
    date: new Date().toISOString().split('T')[0],
    dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    clientName: '',
    clientEmail: '',
    clientAddress: '',
    yourName: '',
    yourEmail: '',
    yourAddress: '',
    items: [{ id: '1', description: '', quantity: 1, price: 0 }],
    notes: '',
    taxRate: 0,
  });

  const [showPreview, setShowPreview] = useState(false);

  const addItem = () => {
    const newItem: LineItem = {
      id: Date.now().toString(),
      description: '',
      quantity: 1,
      price: 0,
    };
    setInvoice({
      ...invoice,
      items: [...invoice.items, newItem],
    });
  };

  const removeItem = (id: string) => {
    if (invoice.items.length > 1) {
      setInvoice({
        ...invoice,
        items: invoice.items.filter(item => item.id !== id),
      });
    }
  };

  const updateItem = (id: string, field: keyof LineItem, value: any) => {
    setInvoice({
      ...invoice,
      items: invoice.items.map(item =>
        item.id === id ? { ...item, [field]: value } : item
      ),
    });
  };

  const updateInvoice = (field: keyof InvoiceData, value: any) => {
    setInvoice({ ...invoice, [field]: value });
  };

  const calculateSubtotal = () => {
    return invoice.items.reduce((sum, item) => sum + item.quantity * item.price, 0);
  };

  const subtotal = calculateSubtotal();
  const tax = subtotal * (invoice.taxRate / 100);
  const total = subtotal + tax;

  const downloadPDF = () => {
    const element = document.getElementById('invoice-preview');
    if (!element) return;

    const html = element.innerHTML;
    const printWindow = window.open('', '', 'width=800,height=600');
    if (printWindow) {
      printWindow.document.write(`
        <!DOCTYPE html>
        <html>
          <head>
            <style>
              body { font-family: Arial, sans-serif; margin: 20px; color: #333; }
              .invoice-container { max-width: 800px; }
              .invoice-header { display: flex; justify-content: space-between; margin-bottom: 30px; border-bottom: 2px solid #333; padding-bottom: 20px; }
              .company-info h2 { margin: 0; font-size: 24px; }
              .invoice-details { text-align: right; }
              .invoice-details p { margin: 5px 0; }
              .client-section { margin-bottom: 30px; }
              .client-section h3 { margin-top: 0; }
              table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
              th { background: #f0f0f0; padding: 10px; text-align: left; font-weight: bold; }
              td { padding: 10px; border-bottom: 1px solid #ddd; }
              .text-right { text-align: right; }
              .totals { float: right; width: 300px; margin-bottom: 30px; }
              .totals p { display: flex; justify-content: space-between; margin: 10px 0; }
              .total-row { font-weight: bold; font-size: 16px; border-top: 2px solid #333; padding-top: 10px; }
              .notes { margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd; }
              .clear { clear: both; }
            </style>
          </head>
          <body>
            ${html}
          </body>
        </html>
      `);
      printWindow.document.close();
      setTimeout(() => {
        printWindow.print();
      }, 250);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-8 py-8">
          <h1 className="text-3xl font-light text-gray-900">Invoice Generator</h1>
          <p className="text-gray-500 text-sm mt-2">Create and manage professional invoices</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Form Section */}
          <div className="lg:col-span-1 space-y-8">
            {/* Basic Info */}
            <div>
              <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-4">Invoice Info</h3>
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <Label className="text-xs text-gray-600">Invoice #</Label>
                    <Input
                      value={invoice.invoiceNumber}
                      onChange={(e) => updateInvoice('invoiceNumber', e.target.value)}
                      className="border-gray-200 focus:border-gray-400 focus:ring-0 text-sm h-9"
                    />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs text-gray-600">Date</Label>
                    <Input
                      type="date"
                      value={invoice.date}
                      onChange={(e) => updateInvoice('date', e.target.value)}
                      className="border-gray-200 focus:border-gray-400 focus:ring-0 text-sm h-9"
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <Label className="text-xs text-gray-600">Due Date</Label>
                  <Input
                    type="date"
                    value={invoice.dueDate}
                    onChange={(e) => updateInvoice('dueDate', e.target.value)}
                    className="border-gray-200 focus:border-gray-400 focus:ring-0 text-sm h-9"
                  />
                </div>
              </div>
            </div>

            {/* Your Details */}
            <div>
              <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-4">From</h3>
              <div className="space-y-3">
                <div className="space-y-1">
                  <Label className="text-xs text-gray-600">Name</Label>
                  <Input
                    value={invoice.yourName}
                    onChange={(e) => updateInvoice('yourName', e.target.value)}
                    className="border-gray-200 focus:border-gray-400 focus:ring-0 text-sm h-9"
                  />
                </div>
                <div className="space-y-1">
                  <Label className="text-xs text-gray-600">Email</Label>
                  <Input
                    type="email"
                    value={invoice.yourEmail}
                    onChange={(e) => updateInvoice('yourEmail', e.target.value)}
                    className="border-gray-200 focus:border-gray-400 focus:ring-0 text-sm h-9"
                  />
                </div>
                <div className="space-y-1">
                  <Label className="text-xs text-gray-600">Address</Label>
                  <Textarea
                    value={invoice.yourAddress}
                    onChange={(e) => updateInvoice('yourAddress', e.target.value)}
                    className="border-gray-200 focus:border-gray-400 focus:ring-0 text-sm h-20 resize-none"
                  />
                </div>
              </div>
            </div>

            {/* Client Details */}
            <div>
              <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-4">Bill To</h3>
              <div className="space-y-3">
                <div className="space-y-1">
                  <Label className="text-xs text-gray-600">Name</Label>
                  <Input
                    value={invoice.clientName}
                    onChange={(e) => updateInvoice('clientName', e.target.value)}
                    className="border-gray-200 focus:border-gray-400 focus:ring-0 text-sm h-9"
                  />
                </div>
                <div className="space-y-1">
                  <Label className="text-xs text-gray-600">Email</Label>
                  <Input
                    type="email"
                    value={invoice.clientEmail}
                    onChange={(e) => updateInvoice('clientEmail', e.target.value)}
                    className="border-gray-200 focus:border-gray-400 focus:ring-0 text-sm h-9"
                  />
                </div>
                <div className="space-y-1">
                  <Label className="text-xs text-gray-600">Address</Label>
                  <Textarea
                    value={invoice.clientAddress}
                    onChange={(e) => updateInvoice('clientAddress', e.target.value)}
                    className="border-gray-200 focus:border-gray-400 focus:ring-0 text-sm h-20 resize-none"
                  />
                </div>
              </div>
            </div>

            {/* Tax Rate */}
            <div>
              <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-4">Settings</h3>
              <div className="space-y-1">
                <Label className="text-xs text-gray-600">Tax Rate (%)</Label>
                <Input
                  type="number"
                  value={invoice.taxRate}
                  onChange={(e) => updateInvoice('taxRate', parseFloat(e.target.value) || 0)}
                  className="border-gray-200 focus:border-gray-400 focus:ring-0 text-sm h-9"
                />
              </div>
            </div>

            {/* Line Items */}
            <div>
              <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-4">Items</h3>
              <div className="space-y-2 mb-3 max-h-96 overflow-y-auto">
                {invoice.items.map((item) => (
                  <div key={item.id} className="flex gap-2 items-end group">
                    <Input
                      placeholder="Description"
                      value={item.description}
                      onChange={(e) => updateItem(item.id, 'description', e.target.value)}
                      className="flex-1 border-gray-200 focus:border-gray-400 focus:ring-0 text-xs h-8"
                    />
                    <Input
                      type="number"
                      placeholder="Qty"
                      value={item.quantity}
                      onChange={(e) => updateItem(item.id, 'quantity', parseFloat(e.target.value) || 1)}
                      className="w-14 border-gray-200 focus:border-gray-400 focus:ring-0 text-xs h-8"
                    />
                    <Input
                      type="number"
                      placeholder="Price"
                      value={item.price}
                      onChange={(e) => updateItem(item.id, 'price', parseFloat(e.target.value) || 0)}
                      className="w-16 border-gray-200 focus:border-gray-400 focus:ring-0 text-xs h-8"
                    />
                    <span className="text-xs font-medium text-gray-700 w-16 text-right flex-shrink-0">
                      ${(item.quantity * item.price).toFixed(2)}
                    </span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeItem(item.id)}
                      className="text-gray-400 hover:text-red-500 hover:bg-transparent h-8 w-8 p-0"
                    >
                      <Trash2 size={16} />
                    </Button>
                  </div>
                ))}
              </div>
              <Button
                onClick={addItem}
                variant="outline"
                size="sm"
                className="w-full border-gray-200 text-gray-600 hover:bg-gray-50 h-8 text-xs"
              >
                <Plus size={14} className="mr-1" /> Add Item
              </Button>
            </div>

            {/* Notes */}
            <div>
              <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-4">Notes</h3>
              <Textarea
                placeholder="Payment terms, thank you message..."
                value={invoice.notes}
                onChange={(e) => updateInvoice('notes', e.target.value)}
                className="border-gray-200 focus:border-gray-400 focus:ring-0 text-sm h-20 resize-none"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2 sticky bottom-0 bg-white pt-4 border-t border-gray-100">
              <Button
                onClick={() => setShowPreview(!showPreview)}
                variant="outline"
                className="flex-1 border-gray-200 text-gray-600 hover:bg-gray-50 h-9 text-sm"
              >
                {showPreview ? 'Hide' : 'Preview'}
              </Button>
              <Button
                onClick={downloadPDF}
                className="flex-1 bg-gray-900 text-white hover:bg-gray-800 h-9 text-sm"
              >
                <Download size={16} className="mr-1" /> PDF
              </Button>
            </div>
          </div>

          {/* Preview Section */}
          {showPreview && (
            <div className="lg:col-span-2 bg-gray-50 rounded-lg p-12 overflow-y-auto max-h-screen">
              <div id="invoice-preview" className="bg-white p-12 rounded-lg space-y-8 shadow-sm">
                {/* Header */}
                <div className="flex justify-between items-start border-b border-gray-200 pb-8">
                  <div>
                    <h1 className="text-2xl font-light text-gray-900">INVOICE</h1>
                    <p className="text-gray-500 text-sm mt-1">{invoice.invoiceNumber}</p>
                  </div>
                  <div className="text-right text-xs text-gray-600 space-y-1">
                    <p><span className="text-gray-400">Date:</span> {invoice.date}</p>
                    <p><span className="text-gray-400">Due:</span> {invoice.dueDate}</p>
                  </div>
                </div>

                {/* Sender & Client Info */}
                <div className="grid grid-cols-2 gap-12 text-xs">
                  <div>
                    <p className="text-gray-400 text-xs uppercase tracking-wide mb-2">From</p>
                    <p className="font-medium text-gray-900">{invoice.yourName || '—'}</p>
                    <p className="text-gray-600 mt-1">{invoice.yourEmail}</p>
                    <p className="text-gray-500 whitespace-pre-wrap text-xs mt-1">{invoice.yourAddress}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-xs uppercase tracking-wide mb-2">Bill To</p>
                    <p className="font-medium text-gray-900">{invoice.clientName || '—'}</p>
                    <p className="text-gray-600 mt-1">{invoice.clientEmail}</p>
                    <p className="text-gray-500 whitespace-pre-wrap text-xs mt-1">{invoice.clientAddress}</p>
                  </div>
                </div>

                {/* Items Table */}
                <Table>
                  <TableHeader>
                    <TableRow className="border-gray-200 hover:bg-transparent">
                      <TableHead className="text-xs font-medium text-gray-600">Description</TableHead>
                      <TableHead className="text-xs font-medium text-gray-600 text-center w-16">Qty</TableHead>
                      <TableHead className="text-xs font-medium text-gray-600 text-right w-20">Price</TableHead>
                      <TableHead className="text-xs font-medium text-gray-600 text-right w-20">Amount</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {invoice.items.map((item) => (
                      <TableRow key={item.id} className="border-gray-100 hover:bg-transparent">
                        <TableCell className="text-xs text-gray-900 py-3">{item.description || '—'}</TableCell>
                        <TableCell className="text-xs text-gray-600 text-center py-3">{item.quantity}</TableCell>
                        <TableCell className="text-xs text-gray-600 text-right py-3">${item.price.toFixed(2)}</TableCell>
                        <TableCell className="text-xs text-gray-900 font-medium text-right py-3">
                          ${(item.quantity * item.price).toFixed(2)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>

                {/* Totals */}
                <div className="flex justify-end pt-4 border-t border-gray-200">
                  <div className="w-56 space-y-2 text-xs">
                    <div className="flex justify-between text-gray-600">
                      <span>Subtotal</span>
                      <span>${subtotal.toFixed(2)}</span>
                    </div>
                    {invoice.taxRate > 0 && (
                      <div className="flex justify-between text-gray-600">
                        <span>Tax ({invoice.taxRate}%)</span>
                        <span>${tax.toFixed(2)}</span>
                      </div>
                    )}
                    <div className="flex justify-between pt-2 border-t border-gray-200 text-gray-900 font-medium">
                      <span>Total</span>
                      <span className="text-base">${total.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                {/* Notes */}
                {invoice.notes && (
                  <div className="border-t border-gray-200 pt-6 text-xs">
                    <p className="text-gray-400 uppercase tracking-wide mb-2">Notes</p>
                    <p className="text-gray-600 whitespace-pre-wrap">{invoice.notes}</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
