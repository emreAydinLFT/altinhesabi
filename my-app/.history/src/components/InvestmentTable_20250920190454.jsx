import React from 'react';

function InvestmentTable({ data, currentPrice, onDelete, onEdit }) {
  return (
    <div className="table-responsive">
      <table className="table table-bordered table-striped mt-4">
        <thead className="table-light">
          <tr>
            <th>Tarih</th>
            <th>Gram</th>
            <th>Alış Fiyatı</th>
            <th>Toplam Tutar</th>
