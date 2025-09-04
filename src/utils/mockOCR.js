// Mock OCR processing function
export const processDocument = async (file) => {
  // Simulate processing delay
  await new Promise(resolve => setTimeout(resolve, 3000));

  // Mock extracted data based on file type
  const mockData = {
    personInfo: {
      firstName: "John",
      lastName: "Smith",
      middleName: "Michael",
      dateOfBirth: "1985-03-15",
      socialSecurityNumber: "***-**-1234",
      address: "123 Main Street, Anytown, ST 12345",
      phoneNumber: "(555) 123-4567",
      email: "john.smith@email.com"
    },
    documentType: file.type === 'application/pdf' ? "Government ID" : "Driver's License",
    fileExtension: file.name.split('.').pop(),
    participants: [
      {
        name: "John Smith",
        role: "Primary Subject"
      },
      {
        name: "Department of Motor Vehicles",
        role: "Issuing Authority"
      },
      {
        name: "State of California",
        role: "Governing Body"
      }
    ],
    metadata: {
      date: "2024-01-15",
      source: "Government Database",
      confidence: "98.5%",
      processingTime: "2.3 seconds",
      language: "English",
      pageCount: file.type === 'application/pdf' ? "2" : "1"
    }
  };

  return mockData;
};

// Additional mock data variations for different document types
export const getMockDataVariations = () => {
  return [
    {
      personInfo: {
        firstName: "Sarah",
        lastName: "Johnson",
        middleName: "Elizabeth",
        dateOfBirth: "1990-07-22",
        socialSecurityNumber: "***-**-5678",
        address: "456 Oak Avenue, Springfield, IL 62701",
        phoneNumber: "(555) 987-6543",
        email: "sarah.johnson@email.com"
      },
      documentType: "Passport",
      fileExtension: "pdf",
      participants: [
        {
          name: "Sarah Johnson",
          role: "Passport Holder"
        },
        {
          name: "U.S. Department of State",
          role: "Issuing Authority"
        }
      ],
      metadata: {
        date: "2024-02-10",
        source: "Passport Office",
        confidence: "99.1%",
        processingTime: "1.8 seconds",
        language: "English",
        pageCount: "2"
      }
    },
    {
      personInfo: {
        firstName: "Michael",
        lastName: "Brown",
        middleName: "David",
        dateOfBirth: "1978-11-08",
        socialSecurityNumber: "***-**-9012",
        address: "789 Pine Street, Portland, OR 97201",
        phoneNumber: "(555) 456-7890",
        email: "michael.brown@email.com"
      },
      documentType: "Birth Certificate",
      fileExtension: "jpg",
      participants: [
        {
          name: "Michael Brown",
          role: "Certificate Subject"
        },
        {
          name: "Portland General Hospital",
          role: "Birth Location"
        },
        {
          name: "Oregon Vital Records",
          role: "Issuing Authority"
        }
      ],
      metadata: {
        date: "2024-03-05",
        source: "Vital Records Office",
        confidence: "97.8%",
        processingTime: "2.7 seconds",
        language: "English",
        pageCount: "1"
      }
    }
  ];
};
