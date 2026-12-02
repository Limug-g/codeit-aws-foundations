import * as aws from "@pulumi/aws"; //pulumi에서 제공하는 aws 라이브러리

export const vpc = new aws.ec2.Vpc("codeit-vpc", {
  cidrBlock: "10.30.0.0/16",
  enableDnsHostnames: true,
  enableDnsSupport: true,
  tags: { Name: "codeit-vpc" },
});

export const vpcId = vpc.id;
