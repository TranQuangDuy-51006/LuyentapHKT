import React from "react";
import { Modal } from "antd";

interface DeleteModalProps {
  open: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function DeleteModal({
  open,
  onConfirm,
  onCancel,
}: DeleteModalProps) {
  return (
    <Modal
      title="Xác nhận xóa"
      open={open}
      onOk={onConfirm}
      onCancel={onCancel}
      okText="Xóa"
      cancelText="Hủy"
      okButtonProps={{ danger: true }}
    >
      <p>Bạn có chắc chắn muốn xóa kho này?</p>
    </Modal>
  );
}
