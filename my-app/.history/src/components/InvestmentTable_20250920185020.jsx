import React from 'react';

function InvestmentTable({ data, currentPrice, onDelete, onEdit }) {
  return (
    <table className="table table-bordered mt-4">
      <thead>
        <tr>
          <th>Tarih</th>
          <th>Gram</th>
          <th>Alış Fiyatı</th>
          <th>Toplam Tutar</th>
          <th>Güncel Değer</th>
          <th>Kâr/Zarar</th>
          <th>İşlem</th>
        </tr>
