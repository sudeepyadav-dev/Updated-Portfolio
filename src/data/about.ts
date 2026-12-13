export interface AboutPillar {
  title: string;
  description: string;
  highlights: string[];
}

export const aboutContent = {
  lead:
    'I am a Java Backend Engineer based in Kolkata, India, focused on building reliable, maintainable enterprise applications and distributed microservice architectures.',
  paragraphs: [
    'Across my engineering tenure from 2023 through the present, I have worked on backend services where correctness, clear domain boundaries, and predictable system behavior matter more than hype. My daily toolkit centers on Java (8, 17, 21), Spring Boot, Spring Security, Spring Data JPA, relational databases, and event-driven messaging.',
    'Rather than treating backend work as isolated CRUD endpoints, I approach systems from contract design to production reliability: designing clean REST APIs, enforcing stateless JWT/LDAP security at the gateway, structuring relational schemas that avoid unnecessary query overhead, and using Kafka with the Transactional Outbox Pattern when services need reliable asynchronous communication.',
    'Debugging distributed systems requires patience and systematic thinking. Tracing requests across gateways, Feign clients, database transactions, and Kafka consumer groups has taught me to value explicit error handling, clear logging, idempotent handlers, and readable code that teammates can safely evolve.',
  ],
  pillars: [
    {
      title: 'Enterprise Backend & REST APIs',
      description:
        'Designing layered Spring Boot services with clean controller-service-repository boundaries, DTO validation, pagination, and predictable OpenAPI contracts.',
      highlights: ['Spring Boot & MVC', 'Input Validation & Advice', 'Swagger / OpenAPI'],
    },
    {
      title: 'Microservices & Event-Driven Systems',
      description:
        'Decomposing business capabilities into focused services connected via OpenFeign, Spring Cloud Gateway, Eureka discovery, and Apache Kafka.',
      highlights: ['Spring Cloud Gateway', 'Apache Kafka', 'Transactional Outbox'],
    },
    {
      title: 'Authentication & Authorization',
      description:
        'Securing enterprise applications using Spring Security filter chains, stateless JWT verification, LDAP integration, and role-based access control.',
      highlights: ['Spring Security', 'JWT & LDAP', 'Service-to-Service Auth'],
    },
    {
      title: 'Database Design & Optimization',
      description:
        'Modeling normalized relational schemas in SQL Server, PostgreSQL, and MySQL, tuning Hibernate/JPA fetch behavior, and caching hot reads in Redis.',
      highlights: ['SQL Server & PostgreSQL', 'Hibernate Tuning', 'Redis Caching'],
    },
  ] as AboutPillar[],
};
