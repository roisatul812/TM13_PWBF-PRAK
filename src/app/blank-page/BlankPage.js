import React from "react";

const BlankPage = () => {
  return (
    <div>

      {/* Title Halaman */}
      <div className="page-header">
        <h3 className="page-title">Blank Page</h3>

        {/* Breadcrumb */}
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb">
            <li className="breadcrumb-item">
              <a href="/dashboard">Dashboard</a>
            </li>
            <li className="breadcrumb-item active" aria-current="page">
              Blank Page
            </li>
          </ol>
        </nav>
      </div>

      {/* Card Konten */}
      <div className="card">
        <div className="card-body">
          <h4 className="card-title">Konten Utama</h4>
          <p>Ini isi konten blank page sesuai tugas.</p>
        </div>
      </div>

    </div>
  );
};

export default BlankPage;
