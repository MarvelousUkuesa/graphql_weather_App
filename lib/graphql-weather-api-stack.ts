import * as cdk from "aws-cdk-lib";
import { Construct } from "constructs";
import * as appsync from "@aws-cdk/aws-appsync-alpha";
import * as lambda from "aws-cdk-lib/aws-lambda-nodejs";
import * as path from "path";

export class GraphqlWeatherApiStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    const API_KEY = process.env.OPENWEATHERMAP_API_KEY;
    // Create the AppSync API
    const api = new appsync.GraphqlApi(this, "WeatherApi", {
      name: "weather-api",
      schema: appsync.SchemaFile.fromAsset(
        path.join(__dirname, "../graphql/schema.graphql")
      ),
      authorizationConfig: {
        defaultAuthorization: {
          authorizationType: appsync.AuthorizationType.API_KEY,
          apiKeyConfig: {
            expires: cdk.Expiration.after(cdk.Duration.days(365)),
          },
        },
      },
      xrayEnabled: true,
    });

    // Create the Lambda function
    const weatherLambda = new lambda.NodejsFunction(this, "WeatherHandler", {
      entry: path.join(__dirname, "../lambda/weather.ts"),
      handler: "handler",
      runtime: cdk.aws_lambda.Runtime.NODEJS_18_X,
      environment: {
        // IMPORTANT: Replace with your OpenWeatherMap API key
        OPENWEATHERMAP_API_KEY: "Your-OpenWeatherMap-API-key-Here",
      },
    });

    // Set the Lambda function as a data source for the API
    const lambdaDs = api.addLambdaDataSource("lambdaDataSource", weatherLambda);

    // Create a resolver for the getWeather query
    lambdaDs.createResolver("getWeatherResolver", {
      typeName: "Query",
      fieldName: "getWeather",
    });

    // Create a resolver for the getWeatherByCoords query
    lambdaDs.createResolver("getWeatherByCoordsResolver", {
      typeName: "Query",
      fieldName: "getWeatherByCoords",
    });

    // Output the API URL and API Key
    new cdk.CfnOutput(this, "GraphQLAPIURL", {
      value: api.graphqlUrl,
    });

    new cdk.CfnOutput(this, "GraphQLAPIKey", {
      value: api.apiKey || "",
    });
  }
}
