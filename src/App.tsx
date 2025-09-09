import React, { useState, useEffect } from "react";
import { Layout, Typography, Pagination } from "antd";
import AddWarehouseForm from "./components/AddWarehouseForm";
import WarehouseList from "./components/WarehouseList";

const { Header, Content } = Layout;
const { Title } = Typography;

export interface Warehouse {
  id: string;
  name: string;
  address: string;
  status: "active" | "inactive";
}

export default function App() {
  const [warehouses, setWarehouses] = useState<Warehouse[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 5;

  useEffect(() => {
    const saved = localStorage.getItem("warehouses");
    if (saved) setWarehouses(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("warehouses", JSON.stringify(warehouses));
  }, [warehouses]);

  const addWarehouse = (warehouse: Warehouse) => {
    setWarehouses([...warehouses, warehouse]);
  };

  const deleteWarehouse = (id: string) => {
    setWarehouses(warehouses.filter((w) => w.id !== id));
  };

  const editWarehouse = (updated: Warehouse) => {
    setWarehouses(warehouses.map((w) => (w.id === updated.id ? updated : w)));
  };

  const startIndex = (currentPage - 1) * pageSize;
  const paginatedData = warehouses.slice(startIndex, startIndex + pageSize);

  return (
    <Layout>
      <Header style={{ background: "#1890ff" }}>
        <Title level={3} style={{ color: "white", margin: 0 }}>
          Quản Lý Kho
        </Title>
      </Header>
      <Content style={{ padding: "20px" }}>
        <AddWarehouseForm onAdd={addWarehouse} />
        <WarehouseList
          warehouses={paginatedData}
          onDelete={deleteWarehouse}
          onEdit={editWarehouse}
        />
        <div style={{ marginTop: 20, textAlign: "center" }}>
          <Pagination
            current={currentPage}
            pageSize={pageSize}
            total={warehouses.length}
            onChange={(page) => setCurrentPage(page)}
          />
        </div>
      </Content>
    </Layout>
  );
}
