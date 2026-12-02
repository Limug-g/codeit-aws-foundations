import * as aws from "@pulumi/aws";
import { vpc } from "./vpc";

export const publicSubnet = new aws.ec2.Subnet("codeit-public-a", {
  vpcId: vpc.id,
  availabilityZone: "ap-northeast-2a",
  cidrBlock: "10.30.0.0/24",
  tags: { Name: "codeit-public-a" },
});

export const privateSubnet = new aws.ec2.Subnet("codeit-private-c", {
    vpcId: vpc.id,
    availabilityZone: "ap-northeast-2c",
    cidrBlock: "10.30.10.0/24",
    tags: { Name: "codeit-private-c" },
});
