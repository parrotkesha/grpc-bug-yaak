import { Controller, UseFilters } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { Http2gRPCExceptionFilter } from '../common/httpToGrpcExceptions';
import { Job } from './dto/job.dto';

@Controller('job')
@UseFilters(Http2gRPCExceptionFilter)
export class JobController {
  @GrpcMethod('JobService', 'getJobs')
  getJobs(): { jobs: Job[] } {
    return {
      jobs: [
        {
          id: '123',
          status: 'active',
          attemptsMade: 1,
          progress: 90,
          timestamp: new Date().toISOString(),
          data: {
            description: 'Test mocked Job',
          },
        },
      ],
    };
  }
}
