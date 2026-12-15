window.JAVA_PREP_DATA = [
["Core Java (25%)",[
["OOP","Class and object|Encapsulation|Inheritance|Polymorphism|Abstraction|Interface vs abstract class|Overloading vs overriding|Compile-time vs runtime polymorphism|Association, aggregation, composition|IS-A vs HAS-A|SOLID principles|Composition vs inheritance"],
["Fundamentals","JDK vs JRE vs JVM|Primitive vs reference types|Pass-by-value|Stack vs heap|String, StringBuilder, StringBuffer|String immutability and pool|== vs equals()|equals/hashCode contract|final, finally, finalize|Static members|Access modifiers|Constructors|Exception hierarchy|Checked vs unchecked|Custom exceptions|Generics|Wrapper classes, autoboxing|Serialization basics|Shallow vs deep copy|Immutable classes"],
["Collections","Collection hierarchy|List, Set, Queue, Map|ArrayList vs LinkedList|HashSet vs TreeSet|HashMap vs Hashtable|HashMap internals|Collision handling|Resizing and load factor|ConcurrentHashMap|HashMap vs ConcurrentHashMap|Comparable vs Comparator|Iterator vs ListIterator|Fail-fast vs fail-safe|PriorityQueue and Deque"],
["Java 8","Lambdas|Functional interfaces|Predicate, Function, Consumer, Supplier|Bi-variants|Method references|Stream API|Intermediate vs terminal ops|filter, map, flatMap|sorted, distinct, reduce|collect, groupingBy, partitioningBy|findFirst vs findAny|Optional, orElse vs orElseGet|Default and static interface methods|Parallel streams|java.time API|CompletableFuture basics|Solved 10+ Stream problems"],
["Java 9-17","Modules (awareness)|var|String: isBlank, lines, strip|HTTP Client|Text blocks|Records|Pattern matching instanceof|Sealed classes|Switch expressions|Helpful NPEs"],
["Java 21-25","Virtual threads|Record patterns|Pattern matching for switch|Sequenced collections|String templates withdrawn|Scoped values|Structured concurrency (preview)|Flexible constructor bodies|Module import declarations|Compact source files|Primitive patterns (preview)"],
["Concurrency","Process vs thread|Thread lifecycle|Runnable vs Callable|Thread vs ExecutorService|Future vs CompletableFuture|Synchronization|Race conditions|Deadlocks|volatile|Atomic classes|Locks|Thread safety|Thread pools|Virtual threads"],
["JVM","JVM architecture|Class loading|Heap and stack|Garbage collection|Young and old generations|Common GCs|Memory leaks|OutOfMemoryError|StackOverflowError|JIT compiler"]]],
["Spring and Spring Boot (25%)",[
["Spring Core","IoC and DI|BeanFactory vs ApplicationContext|Bean lifecycle|Bean scopes|@Component/@Service/@Repository/@Controller|@Bean vs @Component|@Configuration|@Autowired|Constructor vs field injection|@Qualifier vs @Primary|Component scanning|Circular dependencies|Spring AOP basics"],
["Spring Boot","Spring vs Spring Boot|Auto-configuration|Starters|Startup process|Properties vs YAML|Profiles|Externalized config|@ConfigurationProperties|Embedded server|Actuator|Logging"],
["MVC and REST","DispatcherServlet|Request lifecycle|HandlerMapping/Adapter|Mapping annotations|@PathVariable, @RequestParam, @RequestBody|DTO vs Entity|Validation (@Valid, @NotNull)|@ControllerAdvice|Filters vs Interceptors|CORS|Pagination and sorting|Status codes|Idempotency|API versioning"],
["Transactions","@Transactional|ACID|Propagation|Isolation|Rollback rules|Read-only transactions|Self-invocation problem|Dirty checking|Optimistic vs pessimistic locking"]]],
["Hibernate and JPA (10%)",[
["JPA","ORM|JPA vs Hibernate vs Spring Data JPA|Entity lifecycle states|EntityManager, persistence context|First and second-level cache|One-to-One, One-to-Many, Many-to-One, Many-to-Many|Lazy vs eager|Cascade types, orphanRemoval|Owning side|JPQL vs native|Derived queries|save vs saveAndFlush|N+1 problem|Fetch join|Entity graphs|Optimistic/pessimistic locking, @Version"]]],
["SQL and Database (15%)",[
["Fundamentals","DDL, DML, DQL, DCL, TCL|CRUD|WHERE, ORDER BY|GROUP BY, HAVING|DISTINCT, aggregates|CASE|LIMIT, OFFSET"],
["Joins and queries","INNER, LEFT, RIGHT, FULL, CROSS joins|Self join|Subqueries, correlated|UNION vs UNION ALL|CTEs|Window functions|ROW_NUMBER, RANK, DENSE_RANK"],
["Concepts","PK, FK, unique|Indexes, composite indexes|Clustered vs non-clustered|Normalization/denormalization|Transactions, isolation levels|Dirty, non-repeatable, phantom reads|DB deadlocks|Execution plan|Query optimization"],
["Practice queries","Second-highest salary|Duplicate records|Above department average|Top earner per department|Top 3 per department|Customers with no orders|Departments with 5+ employees|Joined in last 6 months|Latest order per customer|Rows in one table not another"]]],
["Redis (5%)",[
["Redis","What and why caching|Redis vs PostgreSQL|Cache-aside|Read/write-through|TTL|Eviction policies|String, Hash, List, Set, Sorted Set|Invalidation|Cache stampede|RDB vs AOF|Pub/sub|Distributed caching|Spring Boot integration|@Cacheable, @CachePut, @CacheEvict|Practical: cached API with TTL"]]],
["Docker (5%)",[
["Docker","Image vs container|Engine and daemon|Dockerfile, layers|FROM, RUN, COPY, EXPOSE, CMD, ENTRYPOINT|Build, run, stop|Port mapping|Volumes, bind mounts|Networks|Env variables|Compose|Logs|Multi-stage builds|Practical: app + Postgres + Redis in Compose"]]],
["Kafka (5%)",[
["Kafka","Kafka vs RabbitMQ|Broker, topic, partition, offset|Producer, consumer, groups|Replication, leader/follower|Ordering|Acks|At-most/at-least/exactly-once|Consumer lag|Retry, dead-letter topic|Idempotent producer|Spring Boot integration|Practical: order-created event"]]],
["Microservices (5%)",[
["Architecture","Monolith vs microservices|Service discovery|API Gateway|REST vs messaging|Sync vs async|Load balancing|Circuit breaker|Retry and timeout|Rate limiting|Distributed tracing|Centralized config|Database per service|Saga|Eventual consistency|Resilience patterns"]]],
["Security: Spring Security, JWT, OAuth2, Keycloak",[
["Spring Security","AuthN vs AuthZ|SecurityFilterChain|SecurityContext|AuthenticationManager/Provider|UserDetailsService|PasswordEncoder, BCrypt|RBAC|@PreAuthorize|CSRF, CORS|Session vs stateless"],
["JWT and refresh tokens","Header, payload, signature|Create and validate|Expiry|Access vs refresh token|Refresh token rotation|Token storage|Revocation|Logout workflow|Signing algorithms|JWT pitfalls"],
["OAuth2 and Keycloak","OAuth2, OIDC|Authorization Code flow|Client Credentials flow|Realm, client, users, roles|Resource Server|JWT validation with Keycloak|Role mapping"],
["Best practices","HTTPS|Password hashing|No hardcoded secrets|Input validation|SQL injection prevention|Least privilege|Rate limiting|No sensitive logging|Practical: secure APIs with JWT/Keycloak"]]],
["Other backend essentials",[
["Testing","Unit vs integration|JUnit 5|Mockito, mock vs spy|@Mock vs @InjectMocks|@SpringBootTest, @WebMvcTest|Testing REST, service, repository"],
["Tools","Maven lifecycle, scopes|Git branching, PRs|Postman|Swagger/OpenAPI|Linux basics|Reading logs"],
["Production thinking","Debug a failed API|Investigate slow API|Find slow SQL|Avoid duplicate requests|Handle concurrent updates|Health monitoring|Config management"]]],
["NEW: Market-demand extras for 2.5 yrs",[
["Modern stack","Spring Boot 3 + Jakarta EE migration|Java 17/21 as baseline|Spring WebFlux/reactive awareness|WebClient / RestClient / OpenFeign|Spring Cloud (Gateway, Config, Eureka)|Resilience4j|Flyway or Liquibase migrations|MapStruct and Lombok|Spring Data JPA specifications/projections|Spring Batch / @Scheduled awareness|gRPC and GraphQL awareness"],
["Design and architecture","Design patterns (Singleton, Factory, Builder, Strategy, Observer)|Layered vs hexagonal/clean architecture|DDD basics|REST maturity, HATEOAS awareness|Outbox pattern|CQRS and event sourcing awareness|12-factor app|Idempotency keys"],
["Quality and DevOps","Testcontainers|Test coverage (JaCoCo)|SonarQube and code quality|CI/CD with Jenkins or GitHub Actions|Kubernetes basics|Basic AWS (EC2, S3, RDS, IAM)|Observability: Micrometer, Prometheus, Grafana|ELK / structured logging|Thread dump and heap dump analysis|Performance tuning (connection pool, JVM flags)"],
["DSA and problem solving","Arrays and strings|Hashing / two sum patterns|Two pointers, sliding window|Recursion and backtracking|Linked list, stack, queue|Trees and BFS/DFS|Sorting and binary search|Big-O analysis|50+ LeetCode easy/medium solved"],
["System design basics","Scaling and load balancing|Caching strategies|Indexing, sharding, replication|SQL vs NoSQL|CAP theorem|Message queues|Design: URL shortener|Design: order system|Design: notification service|Design: rate limiter"],
["Interview readiness","Explain your project architecture end to end|Resume tuned for backend roles|Behavioral stories (STAR)|Explain a production bug you fixed|Using AI tools well in development|2 mock interviews done|Salary expectation research|LinkedIn and Naukri profiles updated"]]]
];
