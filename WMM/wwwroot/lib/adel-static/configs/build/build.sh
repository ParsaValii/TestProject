#!/bin/bash

set -e

docker build -t aspcore-build --build-arg NEWUID=$UID docker/
export version=1.3.${4##*-} && docker-compose -f docker-compose.ci.build.yml up
