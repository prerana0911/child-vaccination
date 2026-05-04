package com.example.ProjectBackend.Service;

import com.example.ProjectBackend.Entity.Enquiry;
import com.example.ProjectBackend.Repository.EnquiryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class EnquiryService {
    @Autowired
    private EnquiryRepository repo;


    public Enquiry create(Enquiry enquiry) {
        return repo.save(enquiry);
    }


    public ResponseEntity<List<Enquiry>> getAll() {
        List<Enquiry> all = repo.findAll();
        return new ResponseEntity<>(all, HttpStatus.OK);
    }


    public ResponseEntity<?> getbyId(Long id) {
        Optional<Enquiry> byId = repo.findById(id);
        if (byId.isPresent()) {
            Enquiry enquiry = byId.get();
            return new ResponseEntity<>(enquiry, HttpStatus.OK);
        }
        return new ResponseEntity<>("User Not Found", HttpStatus.NOT_FOUND);
    }

    public ResponseEntity<?> update(Long id,Enquiry enquiry) {
        Optional<Enquiry> byId = repo.findById(id);
        if (byId.isPresent()) {
            Enquiry enquiry1 = byId.get();
            enquiry1.setName(enquiry.getName());
            enquiry1.setEmail(enquiry.getEmail());
            enquiry1.setMobile(enquiry.getMobile());
            enquiry1.setMessage(enquiry.getMessage());
            enquiry1.setSubject(enquiry.getSubject());
            Enquiry save = repo.save(enquiry);
            return new ResponseEntity<>(save, HttpStatus.OK);
        }
        return new ResponseEntity<>("User Not Found",HttpStatus.NOT_FOUND);
    }
    public ResponseEntity<String> delete (Long id){
        Optional<Enquiry> byId = repo.findById(id);
        if(byId.isPresent()){
            repo.deleteById(id);
            return  new ResponseEntity<>("Record Delete",HttpStatus.OK);
        }
        return new ResponseEntity<>("User Not Found",HttpStatus.NOT_FOUND);
    }
}
