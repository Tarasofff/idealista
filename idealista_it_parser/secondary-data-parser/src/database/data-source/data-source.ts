import appConfig from '../../config/app.config';
import { DataSource } from 'typeorm';

const connection = appConfig().database.connection.secondary;

const dataSource: DataSource = new DataSource(connection);

export default dataSource;
