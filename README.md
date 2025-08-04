Architecture Overview
The application follows a simple, serverless architecture:

Client Request
│
▼
AWS AppSync (GraphQL Endpoint)
│
▼
AWS Lambda (Resolver Function)
│
▼
Third-Party Weather API (e.g., OpenWeatherMap)
│
▼
Client Response

Prerequisites
Before you begin, ensure you have the following installed and configured on your local machine:

Node.js: v18.x or later

npm: v8.x or later

AWS CLI: Configured with your AWS account credentials.

AWS CDK Toolkit: npm install -g aws-cdk

An API Key from a third-party weather provider (e.g., OpenWeatherMap).

Setup and Configuration
Follow these steps to set up the project locally.

1. Clone the Repository

2. Install Dependencies
3. Configure API Key : The Lambda function requires your third-party weather API key to function. You must add this key to the CDK stack definition.
   Open the file lib/graphql-weather-api-stack.ts. Find the following line within the weatherLambda definition:
   // IMPORTANT: Replace with your OpenWeatherMap API key
   OPENWEATHERMAP_API_KEY: 'YOUR_OPENWEATHERMAP_API_KEY',

Replace 'YOUR_OPENWEATHERMAP_API_KEY' with your actual API key.

Note: For production applications, it is highly recommended to use AWS Secrets Manager to store and retrieve sensitive keys instead of hardcoding them in the stack.

Deployment
Once the setup is complete, you can deploy the entire backend stack to your AWS account using the CDK CLI.

1. Bootstrap your AWS Environment (If not already done)

If this is the first time you are deploying a CDK stack to this AWS account/region combination, you need to run the bootstrap command:

cdk bootstrap

2. Deploy the Stack

Run the deploy command from the root of the project directory.

cdk deploy

The CDK will synthesize a CloudFormation template and provision all the necessary resources (AppSync API, Lambda function, IAM roles, etc.). This process may take a few minutes.

Upon successful completion, the terminal will display the outputs, including your unique GraphQLAPIURL and GraphQLAPIKey. You will need these to test the API.

Outputs:
GraphqlWeatherApiStack.GraphQLAPIKey = da2-xxxxxxxxxxxxxxxxxxxxxxxxxx
GraphqlWeatherApiStack.GraphQLAPIURL = https://xxxxxxxxxx.appsync-api.us-east-1.amazonaws.com/graphql

use the index.html file attached to to test endpoint,
