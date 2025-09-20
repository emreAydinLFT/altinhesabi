import React, { useState, useEffect } from 'react';
import InvestmentForm from './components/InvestmentForm';
import InvestmentTable from './components/InvestmentTable';
import SummaryCard from './components/SummaryCard';
import InvestmentChart from './components/InvestmentChart';
import { db } from './firebase';
import {
  collection,
  getDocs,
  addDoc,
  deleteDoc,
  updateDoc,
  doc
} from 'firebase/firestore';

function App() {
  const [investments, setInvestments] = useState([]);
  const [currentPrice, setCurrentPrice] = useState('');
  const [editIndex, setEditIndex] = useState(null);
  const [activeTab, setActiveTab] = useState('form');
  const [showSavedMessage, setShowSavedMessage] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      try {
        const snapshot = await getDocs(collection(db, 'investments'));
        const loaded = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setInvestments(loaded);
      } catch (error) {
        console.error('Veriler Firestore’dan alınamadı:', error);
      }
    };
    loadData();
  }, []);

  const handleAddInvestment = async (entry) => {
    try {
      const docRef = await addDoc(collection(db, 'investments'), entry);
      setInvestments(prev => [...prev, { id: docRef.id, ...entry }]);
      setShowSavedMessage(true);
      setTimeout(() => setShowSavedMessage(false), 2000);
      setActiveTab('table');
    } catch (error) {
      console.error('Yatırım eklenemedi:', error);
    }
  };

  const handleDelete = async (index) => {
    const item = investments[index];
    await deleteDoc(doc(db, 'investments', item.id));
    const updated = [...investments];
    updated.splice(index, 1);
    setInvestments(updated);
  };

  const handleEdit = (index) => {
    setEditIndex(index);
    setActiveTab('form');
  };

  const handleUpdate = async (updatedEntry) => {
    const item = investments[editIndex];
    await updateDoc(doc(db, 'investments', item.id), updatedEntry);
    const updated = [...investments];
    updated[editIndex] = { ...updatedEntry, id: item.id };
    setInvestments(updated);
    setEditIndex(null);
    setActiveTab('table');
  };

  return (
    <div className="container mt-4">
      <div className="card shadow-sm p-4">
        <h2 className="mb-4 text-center text-primary">📈 Gram Altın Yatırım Takibi</h2>
        <p className="text-center">
          Güncel Gram Altın Fiyatını sen gir: <strong className="text-danger">Manuel giriş aktif</strong>
        </p>

        <div className="d-flex justify-content-center mb-4 gap-2 flex-wrap">
          <button className="btn btn-success" onClick={() => setActiveTab('form')}>➕ Yatırım Ekle</button>
          <button className="btn btn-info" onClick={() => setActiveTab('table')}>📋 Yatırımlarım</button>
          <button className="btn btn-warning" onClick={() => setActiveTab('chart')}>📊 Grafik</button>
        </div>

        {showSavedMessage && (
          <div className="alert alert-success text-center">✅ Yatırım başarıyla kaydedildi!</div>
        )}

        {activeTab === 'form' && (
          <InvestmentForm
            onAdd={handleAddInvestment}
            onUpdate={handleUpdate}
            editData={editIndex !== null ? investments[editIndex] : null}
            currentPrice={currentPrice}
          />
        )}

        {activeTab === 'table' && investments.length > 0 && (
          <>
            <InvestmentTable
              data={investments}
              currentPrice={currentPrice}
              onDelete={handleDelete}
              onEdit={handleEdit}
            />
            <SummaryCard data={investments} currentPrice={currentPrice} />
          </>
        )}

        {activeTab === 'chart' && (
          <InvestmentChart data={investments} currentPrice={currentPrice} />
        )}
      </div>
    </div>
  );
}

export default App;
import React, { useState, useEffect } from 'react';
import InvestmentForm from './components/InvestmentForm';
import InvestmentTable from './components/InvestmentTable';
import SummaryCard from './components/SummaryCard';
import InvestmentChart from './components/InvestmentChart';
import { db } from './firebase';
import {
  collection,
  getDocs,
  addDoc,
  deleteDoc,
  updateDoc,
  doc
} from 'firebase/firestore';

function App() {
  const [investments, setInvestments] = useState([]);
  const [currentPrice, setCurrentPrice] = useState('');
  const [editIndex, setEditIndex] = useState(null);
  const [activeTab, setActiveTab] = useState('form');
  const [showSavedMessage, setShowSavedMessage] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      try {
        const snapshot = await getDocs(collection(db, 'investments'));
        const loaded = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setInvestments(loaded);
      } catch (error) {
        console.error('Veriler Firestore’dan alınamadı:', error);
      }
    };
    loadData();
  }, []);

  const handleAddInvestment = async (entry) => {
    try {
      const docRef = await addDoc(collection(db, 'investments'), entry);
      setInvestments(prev => [...prev, { id: docRef.id, ...entry }]);
      setShowSavedMessage(true);
      setTimeout(() => setShowSavedMessage(false), 2000);
      setActiveTab('table');
    } catch (error) {
      console.error('Yatırım eklenemedi:', error);
    }
  };

  const handleDelete = async (index) => {
    const item = investments[index];
    await deleteDoc(doc(db, 'investments', item.id));
    const updated = [...investments];
    updated.splice(index, 1);
    setInvestments(updated);
  };

  const handleEdit = (index) => {
    setEditIndex(index);
    setActiveTab('form');
  };

  const handleUpdate = async (updatedEntry) => {
    const item = investments[editIndex];
    await updateDoc(doc(db, 'investments', item.id), updatedEntry);
    const updated = [...investments];
    updated[editIndex] = { ...updatedEntry, id: item.id };
    setInvestments(updated);
    setEditIndex(null);
    setActiveTab('table');
  };

  return (
    <div className="container mt-4">
      <div className="card shadow-sm p-4">
        <h2 className="mb-4 text-center text-primary">📈 Gram Altın Yatırım Takibi</h2>
        <p className="text-center">
          Güncel Gram Altın Fiyatını sen gir: <strong className="text-danger">Manuel giriş aktif</strong>
        </p>

        <div className="d-flex justify-content-center mb-4 gap-2 flex-wrap">
          <button className="btn btn-success" onClick={() => setActiveTab('form')}>➕ Yatırım Ekle</button>
          <button className="btn btn-info" onClick={() => setActiveTab('table')}>📋 Yatırımlarım</button>
          <button className="btn btn-warning" onClick={() => setActiveTab('chart')}>📊 Grafik</button>
        </div>

        {showSavedMessage && (
          <div className="alert alert-success text-center">✅ Yatırım başarıyla kaydedildi!</div>
        )}

        {activeTab === 'form' && (
          <InvestmentForm
            onAdd={handleAddInvestment}
            onUpdate={handleUpdate}
            editData={editIndex !== null ? investments[editIndex] : null}
            currentPrice={currentPrice}
          />
        )}

        {activeTab === 'table' && investments.length > 0 && (
          <>
            <InvestmentTable
              data={investments}
              currentPrice={currentPrice}
              onDelete={handleDelete}
              onEdit={handleEdit}
            />
            <SummaryCard data={investments} currentPrice={currentPrice} />
          </>
        )}

        {activeTab === 'chart' && (
          <InvestmentChart data={investments} currentPrice={currentPrice} />
        )}
      </div>
    </div>
  );
}

export default App;
