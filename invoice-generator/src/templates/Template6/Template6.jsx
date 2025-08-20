// Template6.jsx
import React from 'react';
import './Template6.css'; // Import the new CSS file

const Template6 = ({ data }) => {
    // Destructure data for cleaner access
    const {
        companyLogo,
        companyName,
        companyAddress,
        companyPhone,
        invoiceNumber,
        invoiceDate,
        paymentDate, // Using paymentDate as Due Date
        billingName,
        billingAddress,
        billingPhone,
        shippingName, // Optional shipping details
        shippingAddress,
        shippingPhone,
        items,
        tax,
        notes,
        accountName,
        accountNumber,
        accountIfscCode
    } = data;

    // Calculate totals
    const subtotal = items.reduce(
        (acc, item) => acc + (parseFloat(item.qty || 0) * parseFloat(item.amount || 0)),
        0
    );
    const taxRate = parseFloat(tax || 0);
    const taxAmount = (subtotal * taxRate) / 100;
    const total = subtotal + taxAmount;

    // Helper to format currency (assuming Euro as currency)
    const formatCurrency = (amount) => `₹ ${parseFloat(amount).toFixed(2)}`;

    return (
        <div className="invoice-template-6">
            {/* Header Section */}
            <header className="t6-header">
                <div className="t6-company-info">
                    {companyLogo && (
                        <img src={companyLogo} alt="Company Logo" className="t6-logo" />
                    )}
                    <h1 className="t6-company-name">{companyName || "Your Business Name"}</h1>
                    <p>{companyAddress}</p>
                    <p>Phone: {companyPhone}</p>
                </div>

                <div className="t6-invoice-id-box">
                    <h2 className="t6-invoice-title">INVOICE</h2>
                    <div className="t6-detail-row">
                        <span>Invoice No:</span>
                        <strong>{invoiceNumber}</strong>
                    </div>
                    <div className="t6-detail-row">
                        <span>Date:</span>
                        <span>{invoiceDate}</span>
                    </div>
                    <div className="t6-detail-row">
                        <span>Due Date:</span>
                        <span>{paymentDate}</span>
                    </div>
                </div>
            </header>

            {/* Address Section */}
            <section className="t6-address-section">
                <div className="t6-address-block">
                    <h3 className="t6-address-heading">Bill To:</h3>
                    <p><strong>{billingName}</strong></p>
                    <p>{billingAddress}</p>
                    <p>Phone: {billingPhone}</p>
                </div>
                {shippingName && ( // Only show Shipping if data is provided
                    <div className="t6-address-block">
                        <h3 className="t6-address-heading">Ship To:</h3>
                        <p><strong>{shippingName}</strong></p>
                        <p>{shippingAddress}</p>
                        <p>Phone: {shippingPhone}</p>
                    </div>
                )}
            </section>

            {/* Items Table Section */}
            <section className="t6-items-section">
                <table>
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Description</th>
                            <th className="t6-text-center">Qty</th>
                            <th className="t6-text-right">Rate</th>
                            <th className="t6-text-right">Amount</th>
                        </tr>
                    </thead>
                    <tbody>
                        {items.map((item, index) => (
                            <tr key={index}>
                                <td>{index + 1}</td>
                                <td>
                                    <strong>{item.name}</strong>
                                    {item.description && <p className="t6-item-description">{item.description}</p>}
                                </td>
                                <td className="t6-text-center">{item.qty}</td>
                                <td className="t6-text-right">{formatCurrency(item.amount)}</td>
                                <td className="t6-text-right">{formatCurrency(item.qty * item.amount)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </section>

            {/* Footer Summary Section */}
            <section className="t6-footer-summary">
                <div className="t6-notes-bank-details">
                    {notes && (
                        <div className="t6-notes">
                            <h3 className="t6-section-heading">Notes:</h3>
                            <p>{notes}</p>
                        </div>
                    )}
                    {(accountName || accountNumber || accountIfscCode) && (
                        <div className="t6-bank-details">
                            <h3 className="t6-section-heading">Bank Details:</h3>
                            {accountName && <p><strong>Bank Name:</strong> {accountName}</p>}
                            {accountNumber && <p><strong>Account No:</strong> {accountNumber}</p>}
                            {accountIfscCode && <p><strong>IFSC Code:</strong> {accountIfscCode}</p>}
                        </div>
                    )}
                </div>

                <div className="t6-totals-box">
                    <div className="t6-total-row">
                        <span>Subtotal:</span>
                        <span>{formatCurrency(subtotal)}</span>
                    </div>
                    {taxRate > 0 && (
                        <div className="t6-total-row">
                            <span>Tax ({taxRate}%):</span>
                            <span>{formatCurrency(taxAmount)}</span>
                        </div>
                    )}
                    <div className="t6-total-row t6-grand-total">
                        <span>TOTAL:</span>
                        <span>{formatCurrency(total)}</span>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Template6;