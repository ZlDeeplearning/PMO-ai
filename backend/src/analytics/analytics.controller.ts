import { Controller, Get, Param, UseGuards, Request } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { AnalyticsService } from './analytics.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('智能分析')
@Controller('analytics')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class AnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) {}

  @Get('projects/:projectId/analysis')
  @ApiOperation({ summary: '分析项目进度' })
  @ApiResponse({ status: 200, description: '分析成功' })
  async analyzeProject(@Param('projectId') projectId: string) {
    return await this.analyticsService.analyzeProject(projectId);
  }

  @Get('projects/:projectId/risks')
  @ApiOperation({ summary: '评估项目风险' })
  @ApiResponse({ status: 200, description: '评估成功' })
  async assessRisks(@Param('projectId') projectId: string) {
    return await this.analyticsService.assessRisks(projectId);
  }

  @Get('projects/:projectId/resources')
  @ApiOperation({ summary: '优化资源配置' })
  @ApiResponse({ status: 200, description: '优化成功' })
  async optimizeResources(@Param('projectId') projectId: string) {
    return await this.analyticsService.optimizeResources(projectId);
  }

  @Get('dashboard')
  @ApiOperation({ summary: '获取分析仪表盘' })
  @ApiResponse({ status: 200, description: '获取成功' })
  async getDashboard(@Request() req: any) {
    return {
      message: '仪表盘数据',
      userId: req.user.id,
      timestamp: new Date().toISOString(),
    };
  }
}
