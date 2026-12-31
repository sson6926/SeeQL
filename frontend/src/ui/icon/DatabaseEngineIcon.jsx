import {Box} from "@mui/material";
import {StorageOutlined} from "@mui/icons-material";
import mssqlIcon from "@assets/icons/db/mssql.svg";
import mysqlIcon from "@assets/icons/db/mysql.svg";
import postgresIcon from "@assets/icons/db/postgres.svg";
import sqliteIcon from "@assets/icons/db/sqlite.svg";

const ENGINE_ICONS = {
    sqlite: sqliteIcon,
    sqlite3: sqliteIcon,
    postgres: postgresIcon,
    postgresql: postgresIcon,
    mysql: mysqlIcon,
    mssql: mssqlIcon,
    sqlserver: mssqlIcon
};

const normalizeEngineKey = (engine) => {
    if (!engine) return "";
    return String(engine).toLowerCase().replace(/[^a-z0-9]/g, "");
};

export const DatabaseEngineIcon = ({engine, size = 18, label, sx}) => {
    const src = ENGINE_ICONS[normalizeEngineKey(engine)];

    if (!src) {
        return <StorageOutlined sx={{fontSize: size, flexShrink: 0, ...sx}} />;
    }

    return (
        <Box
            component="img"
            src={src}
            alt={label || String(engine)}
            sx={{
                width: size,
                height: size,
                objectFit: "contain",
                flexShrink: 0,
                display: "block",
                ...sx
            }}
        />
    );
};
