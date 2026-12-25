
import {
  Truck,
  CreditCard,
  RefreshCw
} from "lucide-react";

function ServiceFeatures() {
  const features = [
    {
      icon: <Truck size={30} />,
      title: "Giao hàng toàn quốc",
      description: "Theo dõi đơn hàng ngay trong tài khoản."
    },
    {
      icon: <CreditCard size={30} />,
      title: "Thanh toán linh hoạt",
      description:
        "MoMo, ZaloPay, chuyển khoản QR hoặc COD."
    },
    {
      icon: <RefreshCw size={30} />,
      title: "Đổi trả dễ dàng",
      description: "Theo chính sách đổi trả của cửa hàng."
    }
  ];

  return (
      <section className="container service-grid">

        {features.map((feature, index) => (
          <div className="service-item" key={index}>
            <div className="service-icon">
              {feature.icon}
            </div>

            <div className="service-info">
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          </div>
        ))}

      </section>
    
  );
}

export default ServiceFeatures;
