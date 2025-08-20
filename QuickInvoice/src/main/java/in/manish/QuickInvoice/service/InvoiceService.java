// in.manish.QuickInvoice.service.InvoiceService.java

package in.manish.QuickInvoice.service;

import in.manish.QuickInvoice.entity.Invoice;
import in.manish.QuickInvoice.repository.InvoiceRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class InvoiceService {

    // Add the 'final' keyword here
    private final InvoiceRepository invoiceRepository;

    public Invoice saveInvoice(Invoice invoice){
        return invoiceRepository.save(invoice);
    }

    public List<Invoice> fetchInvoice(){
        return  invoiceRepository.findAll();
    }

    public void removeInvoice(String invoiceId){
        Invoice exisingInvoice =invoiceRepository.findById(invoiceId)
                .orElseThrow(()-> new RuntimeException("Invoice not found :"+invoiceId));
        invoiceRepository.delete(exisingInvoice);
    }
}