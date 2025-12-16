import { useRef } from 'react';

export default function HostelFees() {
  const contentRef = useRef();

  const handleDownload = () => {
    window.print();
  };

  return (
    <div className="bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-primary to-secondary text-white py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 left-10 w-32 h-32 border-4 border-white rounded-full animate-ping"></div>
          <div className="absolute top-20 right-20 w-24 h-24 border-4 border-white rotate-45 animate-spin" style={{animationDuration: '8s'}}></div>
          <div className="absolute bottom-20 left-1/4 w-40 h-40 border-4 border-white rounded-full animate-pulse"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <h1 className="text-5xl font-bold mb-6">Fee Structure of Hostel</h1>
          <p className="text-xl opacity-90">Transparent and affordable accommodation charges</p>
        </div>
      </section>

      {/* Fee Table Section */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4" ref={contentRef} id="fee-content">
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border-4 border-primary">
            {/* Decorative Header */}
            <div className="bg-gradient-to-r from-primary to-secondary p-6">
              <h2 className="text-3xl font-bold text-white text-center">FEE STRUCTURE OF HOSTEL</h2>
            </div>

            {/* Fee Table */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-primary text-white">
                    <th className="border-4 border-primary p-4 text-lg font-bold">S.No.</th>
                    <th className="border-4 border-primary p-4 text-lg font-bold">Particulars</th>
                    <th className="border-4 border-primary p-4 text-lg font-bold">Yearly</th>
                    <th className="border-4 border-primary p-4 text-lg font-bold">Half Yearly (in Installment)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="hover:bg-blue-50 transition-colors">
                    <td className="border-4 border-primary p-4 text-center font-semibold">1</td>
                    <td className="border-4 border-primary p-4 font-semibold">Accommodations Charges</td>
                    <td className="border-4 border-primary p-4 text-center font-bold text-lg">30,000</td>
                    <td className="border-4 border-primary p-4 text-center font-bold text-lg">15,000</td>
                  </tr>
                  <tr className="hover:bg-blue-50 transition-colors">
                    <td className="border-4 border-primary p-4 text-center font-semibold">2</td>
                    <td className="border-4 border-primary p-4 font-semibold">Mess Charges</td>
                    <td className="border-4 border-primary p-4 text-center font-bold text-lg">36,000</td>
                    <td className="border-4 border-primary p-4 text-center font-bold text-lg">18000</td>
                  </tr>
                  <tr className="bg-primary text-white">
                    <td colSpan="2" className="border-4 border-primary p-4 text-center font-bold text-xl">GRAND TOTAL</td>
                    <td className="border-4 border-primary p-4 text-center font-bold text-2xl">66,000</td>
                    <td className="border-4 border-primary p-4 text-center font-bold text-2xl">33,000</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Additional Notes */}
            <div className="p-8 bg-gray-50">
              <h3 className="text-2xl font-bold text-gray-800 mb-6 italic">Additional Notes (Fee & Hostel Conduct):</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span>Hostel fee once paid is non-refundable and non-transferable under any conditions.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span>The hostel fee does not include personal laundry charges, personal expenses, or any extra services requested by students.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span>Any damage to hostel property will be recovered from the student(s) concerned.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span>Security deposit (if applicable) will be refunded only after proper clearance.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span>In case of disciplinary action or expulsion, the student will forfeit the entire hostel fee.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Download Button */}
          <div className="text-center mt-8">
            <button onClick={handleDownload} className="bg-gradient-to-r from-primary to-secondary text-white px-8 py-4 rounded-lg font-bold text-lg hover:shadow-xl transition-all hover:scale-105">
              <i className="fas fa-download mr-2"></i>Download Fee Structure
            </button>
          </div>
        </div>
      </section>

      <style jsx>{`
        @media print {
          @page {
            size: A4;
            margin: 1cm;
          }
          html, body {
            height: auto;
            overflow: visible;
          }
          body * {
            visibility: hidden;
          }
          #fee-content, #fee-content * {
            visibility: visible;
          }
          #fee-content {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            height: auto;
            overflow: visible;
          }
          button {
            display: none !important;
          }
          .bg-gradient-to-b {
            min-height: auto !important;
            height: auto !important;
          }
        }
      `}</style>
    </div>
  );
}
