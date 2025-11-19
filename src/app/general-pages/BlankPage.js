import React from 'react';
import { Breadcrumb } from 'react-bootstrap';

const BlankPage = () => {
  return (
    <div className="page-body-wrapper">
      <div className="content-wrapper">

        {/* TITLE */}
        <h3 className="page-title mb-3">Blank Page</h3>

        {/* BREADCRUMB */}
        <Breadcrumb>
          <Breadcrumb.Item href="/dashboard">Dashboard</Breadcrumb.Item>
          <Breadcrumb.Item active>Blank Page</Breadcrumb.Item>
        </Breadcrumb>

        {/* CARD UNTUK KONTEN */}
        <div className="card mt-4" style={{ border: "1px solid #ddd" }}>
          <div className="card-body">
            <h5 className="card-title">Ini Bagian Card Title</h5>
            <p className="card-text">
              Ini Bagian Card Text
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default BlankPage;
