import {
    AccountBalanceOutlined,
    BarChartOutlined,
    BusinessOutlined,
    CodeOutlined,
    DnsOutlined,
    LocalHospitalOutlined,
    SchoolOutlined,
    ScienceOutlined,
    ShoppingBagOutlined,
    StorageOutlined
} from "@mui/icons-material";

export const DatasetIcon = ({iconKey, ...props}) => {
    switch (iconKey) {
        case "shop":
            return <ShoppingBagOutlined {...props} />;
        case "school":
            return <SchoolOutlined {...props} />;
        case "office":
            return <BusinessOutlined {...props} />;
        case "database":
            return <DnsOutlined {...props} />;
        case "code":
            return <CodeOutlined {...props} />;
        case "finance":
            return <AccountBalanceOutlined {...props} />;
        case "health":
            return <LocalHospitalOutlined {...props} />;
        case "analytics":
            return <BarChartOutlined {...props} />;
        case "science":
            return <ScienceOutlined {...props} />;
        case "empty":
        default:
            return <StorageOutlined {...props} />;
    }
};
