import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { ReflectionService } from '@grpc/reflection';
import { join } from 'path';

const PORT = process.env.GRPC_PORT ?? 8888;

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    AppModule,
    {
      transport: Transport.GRPC,
      options: {
        url: `0.0.0.0:${PORT}`,
        package: 'integration',
        loader: {
          enums: String,
          keepCase: true,
        },
        protoPath: join(__dirname, '../integration.proto'),
        onLoadPackageDefinition: (pkg, server) => {
          // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
          new ReflectionService(pkg).addToServer(server);
        },
      },
    },
  );
  await app.listen();
}
bootstrap();
