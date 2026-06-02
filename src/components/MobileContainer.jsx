const MobileContainer = ({ children }) => {
  return (
    <div className="wrapper">
      <div className="mobile-screen">
        {children}
      </div>
    </div>
  );
};

export default MobileContainer;