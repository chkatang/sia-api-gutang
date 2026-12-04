# SIA API

A workspace for building and documenting the **SIA (School Activity) API**.

## Workspace status

This README currently tracks the documentation work completed in the workspace:

- Established the repository name as `sia-api`.
- Added a plain-language overview of what an API is and how it is defined.
- Documented the main API concepts used by developers: endpoints, HTTP methods, request data, responses, validation, authentication, authorization, and API specifications.
- Clarified that implementation details must come from the repository rather than assumptions in the README.
- Listed the areas of the codebase to inspect when defining the real API.

## What an API is

An API (Application Programming Interface) defines how software clients communicate with a service: the available operations, accepted inputs, expected responses, and possible errors.

The implementation, tests, and API specification remain the authoritative sources of behavior. The README should not invent features that are not present in the workspace.

## API concepts

- **Endpoints:** A URL and HTTP operation that represents an action or resource.
- **HTTP methods:** `GET`, `POST`, `PUT`, `PATCH`, and `DELETE` describe the requested kind of operation.
- **Request data:** Inputs may come from path parameters, query parameters, headers, or a JSON request body.
- **Responses:** Responses contain a status code, headers, and optionally a body.
- **Validation:** Inputs should be checked for required fields, types, formats, and business rules.
- **Authentication:** Identifies who is making the request.
- **Authorization:** Determines what the authenticated caller is allowed to do.
- **API specifications:** OpenAPI or another specification format can describe routes, schemas, parameters, and responses.


## References

- [HTTP Semantics, RFC 9110](https://www.rfc-editor.org/rfc/rfc9110)
- [OpenAPI Specification](https://spec.openapis.org/oas/latest.html)
