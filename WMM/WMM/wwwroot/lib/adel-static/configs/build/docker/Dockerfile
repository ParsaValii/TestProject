FROM microsoft/aspnetcore-build:1.0-1.1-2017-03

ARG NEWUID

RUN useradd user -u $NEWUID -m -G sudo
RUN mv /root/.nuget /root/.npm /root/.dotnet /home/user/ 
RUN chown -R user:user /home/user/

USER user