import { default as PATHS } from '../../paths';

const SIDEBAR_DEFAULT_BACKEND = [
      { text: 'Overview - Backend', link: PATHS.BACKEND_INDEX },
      {
        text: 'Main',
        items: [
          { 
            text: 'Java', 
            link: PATHS.BACKEND_INDEX+'java/',
            // collapsed: true,
            // items: [
            //   { text: 'Overview', link: PATHS.BACKEND_INDEX+'java/' },
            //   { text: 'OOP and OOD', link: PATHS.BACKEND_INDEX+'java/oop-and-ood' },
            //   { text: 'JVM Architecture', link: PATHS.BACKEND_INDEX+'java/jvm-architecture' },
            //   { text: 'Core Java', collapsed: true, items: [{ text: 'ByteCode', link: PATHS.BACKEND_INDEX+'java/core' }] },
            // ]
          },
          { text: 'Spring', link: PATHS.BACKEND_INDEX+'spring/' },
          { text: 'Hibernate', link: PATHS.BACKEND_INDEX+'hibernate/' },
        ]
      },
      {
        text: 'Testing',
        items: [
          { text: 'JUnit', link: PATHS.BACKEND_INDEX+'/test/junit' },
          // { text: 'Mockito', link: PATHS.BACKEND_INDEX+'/test/mockito' },
          { text: 'Cucumber', link: PATHS.BACKEND_INDEX+'/test/cucumber' },
        ]
      },
      {
        text: 'Libraries',
        items: [
          { text: 'Object Mapper', link: PATHS.BACKEND_INDEX+'/libraries/mapper' },
          { text: 'Json', link: PATHS.BACKEND_INDEX+'/libraries/json' },
          { text: 'XML', link: PATHS.BACKEND_INDEX+'/libraries/xml' },
          { text: 'Lombok', link: PATHS.BACKEND_INDEX+'/libraries/lombok' },
          { text: 'Logger SLF4J', link: PATHS.BACKEND_INDEX+'/libraries/logger' },
          { text: 'Feign', link: PATHS.BACKEND_INDEX+'/libraries/feign' },
        ]
      },
      {
        text: 'API',
        items: [
          { text: 'Http', link: PATHS.BACKEND_INDEX+'/api/http' },
          { text: 'CORS', link: PATHS.BACKEND_INDEX+'/api/cors' },
          { text: 'REST', link: PATHS.BACKEND_INDEX+'/api/rest' },
          { text: 'OWASP', link: PATHS.BACKEND_INDEX+'/api/owasp' },
        ]
      },
      {
        text: 'Services',
        items: [
          { text: 'WebServices', link: PATHS.BACKEND_INDEX+'/services/webservices' },
          { text: 'Microservices', link: PATHS.BACKEND_INDEX+'/services/microservices' },
        ]
      },
      {
        text: 'API Docs',
        items: [
          { text: 'Swagger', link: PATHS.BACKEND_INDEX+'/api/swagger' },
          { text: 'Open API', link: PATHS.BACKEND_INDEX+'/api/openapi' },
        ]
      },
      {
        text: 'Messaging',
        items: [
          { text: 'Apache Kafka', link: PATHS.BACKEND_INDEX+'/messaging/kafka' },
          { text: 'Rabbit MQ', link: PATHS.BACKEND_INDEX+'/messaging/rabbit-mq' },
        ]
      },
    ]

export default SIDEBAR_DEFAULT_BACKEND;