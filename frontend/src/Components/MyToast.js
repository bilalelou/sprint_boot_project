import React, { Component } from 'react';
import { Toast } from 'react-bootstrap';

class MyToast extends Component {
  render() {
    const { children, show, type } = this.props;
    const toastCss = {
      position: 'fixed',
      top: '10px',
      right: '10px',
      zIndex: 1,
      minWidth: '300px'
    };

    return (
      <div style={toastCss}>
        <Toast show={show} className={`border border-${type}`}>
          <Toast.Header className={`bg-${type} text-white`} closeButton={false}>
            <strong className="me-auto">Notification</strong>
          </Toast.Header>
          <Toast.Body>{children}</Toast.Body>
        </Toast>
      </div>
    );
  }
}

export default MyToast;
