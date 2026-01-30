#!/usr/bin/env node

// 简化的MCP服务器用于测试
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from '@modelcontextprotocol/sdk/types.js';

const server = new Server(
  {
    name: 'oura-mcp-server',
    version: '1.0.0',
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

// 定义工具
const tools = [
  {
    name: 'get_personal_info',
    description: "Get user's personal information and ring details",
    inputSchema: {
      type: 'object',
      properties: {},
    },
  },
  {
    name: 'get_sleep_summary',
    description: 'Get sleep data for a date range',
    inputSchema: {
      type: 'object',
      properties: {
        start_date: {
          type: 'string',
          description: 'Start date in YYYY-MM-DD format',
        },
        end_date: {
          type: 'string',
          description: 'End date in YYYY-MM-DD format (optional)',
        },
        include_hrv: {
          type: 'boolean',
          description: 'Include HRV data (default: false)',
        },
      },
      required: ['start_date'],
    },
  },
  {
    name: 'get_readiness_score',
    description: 'Get daily readiness scores',
    inputSchema: {
      type: 'object',
      properties: {
        start_date: {
          type: 'string',
          description: 'Start date in YYYY-MM-DD format',
        },
        end_date: {
          type: 'string',
          description: 'End date in YYYY-MM-DD format (optional)',
        },
      },
      required: ['start_date'],
    },
  },
  {
    name: 'get_activity_summary',
    description: 'Get activity data for a date range',
    inputSchema: {
      type: 'object',
      properties: {
        start_date: {
          type: 'string',
          description: 'Start date in YYYY-MM-DD format',
        },
        end_date: {
          type: 'string',
          description: 'End date in YYYY-MM-DD format (optional)',
        },
      },
      required: ['start_date'],
    },
  },
  {
    name: 'get_heart_rate',
    description: 'Get heart rate data (5-minute intervals)',
    inputSchema: {
      type: 'object',
      properties: {
        start_datetime: {
          type: 'string',
          description: 'Start datetime in ISO 8601 format',
        },
        end_datetime: {
          type: 'string',
          description: 'End datetime in ISO 8601 format (optional)',
        },
      },
      required: ['start_datetime'],
    },
  },
  {
    name: 'get_workouts',
    description: 'Get workout sessions',
    inputSchema: {
      type: 'object',
      properties: {
        start_date: {
          type: 'string',
          description: 'Start date in YYYY-MM-DD format',
        },
        end_date: {
          type: 'string',
          description: 'End date in YYYY-MM-DD format (optional)',
        },
      },
      required: ['start_date'],
    },
  },
  {
    name: 'get_sleep_detailed',
    description: 'Get detailed sleep period data (multiple sleep sessions per day)',
    inputSchema: {
      type: 'object',
      properties: {
        start_date: {
          type: 'string',
          description: 'Start date in YYYY-MM-DD format',
        },
        end_date: {
          type: 'string',
          description: 'End date in YYYY-MM-DD format (optional)',
        },
      },
      required: ['start_date'],
    },
  },
  {
    name: 'get_tags',
    description: 'Get user-created tags (notes/comments on specific days)',
    inputSchema: {
      type: 'object',
      properties: {
        start_date: {
          type: 'string',
          description: 'Start date in YYYY-MM-DD format',
        },
        end_date: {
          type: 'string',
          description: 'End date in YYYY-MM-DD format (optional)',
        },
      },
      required: ['start_date'],
    },
  },
  {
    name: 'get_health_insights',
    description: 'Get AI-powered insights based on recent data',
    inputSchema: {
      type: 'object',
      properties: {
        days: {
          type: 'number',
          description: 'Number of days to analyze (default: 7)',
        },
      },
    },
  },
];

// 处理工具列表请求
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools,
  };
});

// 处理工具调用请求
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  console.error(`Tool called: ${name}`, args);

  // 返回模拟数据
  let result;
  switch (name) {
    case 'get_personal_info':
      result = {
        age: 30,
        weight: 70,
        height: 175,
        biological_sex: 'male',
        email: 'test@example.com',
      };
      break;
    case 'get_sleep_summary':
      result = {
        data: [
          {
            date: args?.start_date || '2024-01-01',
            score: 85,
            total_sleep_duration: 28800,
            efficiency: 90,
          },
        ],
      };
      break;
    case 'get_readiness_score':
      result = {
        data: [
          {
            date: args?.start_date || '2024-01-01',
            score: 78,
            temperature_deviation: 0.5,
          },
        ],
      };
      break;
    case 'get_activity_summary':
      result = {
        data: [
          {
            date: args?.start_date || '2024-01-01',
            score: 82,
            active_calories: 500,
            steps: 8500,
          },
        ],
      };
      break;
    case 'get_heart_rate':
      result = {
        data: [
          {
            timestamp: new Date().toISOString(),
            bpm: 72,
            source: 'ring',
          },
        ],
      };
      break;
    case 'get_workouts':
      result = {
        data: [
          {
            date: args?.start_date || '2024-01-01',
            activity: 'walking',
            intensity: 'medium',
            calories: 200,
          },
        ],
      };
      break;
    case 'get_sleep_detailed':
      result = {
        data: [
          {
            date: args?.start_date || '2024-01-01',
            type: 'long_sleep',
            bedtime_start: '22:00',
            bedtime_end: '06:00',
          },
        ],
      };
      break;
    case 'get_tags':
      result = {
        data: [
          {
            date: args?.start_date || '2024-01-01',
            text: 'Felt great today',
            tags: ['energy'],
          },
        ],
      };
      break;
    case 'get_health_insights':
      result = {
        insights: [
          {
            category: 'sleep',
            finding: 'Your sleep quality is improving',
            recommendation: 'Keep up the good work',
          },
        ],
      };
      break;
    default:
      throw new Error(`Unknown tool: ${name}`);
  }

  return {
    content: [
      {
        type: 'text',
        text: JSON.stringify(result, null, 2),
      },
    ],
  };
});

// 启动服务器
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error('Oura MCP Server running on stdio');
}

main().catch((error) => {
  console.error('Server error:', error);
  process.exit(1);
});