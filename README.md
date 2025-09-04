# Document Intelligence Dashboard

A professional React dashboard UI that showcases an OCR data extraction tool. This proof-of-concept demonstrates how structured information can be extracted from various document types using OCR technology.

**Developed by Esteban Marin for Tary Analytics**

## Features

- **Modern UI Design**: Clean, professional interface with alternating white and navy blue sections
- **Document Upload**: Drag-and-drop file upload supporting PDF, JPG, and PNG formats
- **Mock OCR Processing**: Simulated cloud processing with loading states
- **Data Visualization**: Structured display of extracted information including:
  - Person information (names, ID numbers, contact details)
  - Document type and metadata
  - Participants and entities involved
  - Processing confidence and timing
- **Responsive Design**: Mobile-friendly layout that works on all devices
- **Interactive Elements**: Smooth animations and hover effects

## Technology Stack

- **React 18**: Modern React with hooks
- **Tailwind CSS**: Utility-first CSS framework for styling
- **Inter Font**: Professional typography
- **Custom Color Palette**: Navy blue and white theme

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. Navigate to the project directory:
   ```bash
   cd "ocr demo"
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open your browser and navigate to `http://localhost:3000`

### Building for Production

To create a production build:

```bash
npm run build
```

This will create an optimized build in the `build` folder.

## Project Structure

```
src/
├── components/
│   ├── Header.js          # Header section with title and description
│   ├── DocumentUpload.js  # File upload component with drag-and-drop
│   └── ProcessedData.js   # Data visualization component
├── utils/
│   └── mockOCR.js         # Mock OCR processing functions
├── App.js                 # Main application component
├── App.css               # Additional custom styles
├── index.js              # Application entry point
└── index.css             # Tailwind CSS imports
```

## Usage

1. **Upload Document**: Drag and drop or click to upload a PDF, JPG, or PNG file
2. **Processing**: The system simulates OCR processing with a 3-second delay
3. **View Results**: Extracted data is displayed in organized cards showing:
   - Personal information
   - Document details
   - Participants
   - Metadata
4. **Reset**: Use the "Upload New Document" button to process another file

## Customization

### Colors
The color scheme can be customized in `tailwind.config.js`:
- Navy blue variations: `navy-50` to `navy-900`
- Default Tailwind colors for accents

### Mock Data
Modify `src/utils/mockOCR.js` to:
- Change processing delay
- Add different data variations
- Customize extracted information structure

### Styling
- Main styles: Tailwind utility classes in components
- Custom styles: `src/App.css` for additional animations and effects
- Typography: Inter font family for professional appearance

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This is a proof-of-concept demonstration project developed by Esteban Marin for Tary Analytics.
